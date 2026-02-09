import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';
import { ConfigService } from '@nestjs/config';
import { IniciarCampanhaDto } from '../../dtos/automacoes.dto';

@Injectable()
export class IniciarCampanhaDisparoUseCase {
  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  async execute(organizacaoId: string, dto: IniciarCampanhaDto) {
    // Validar instância
    const instancia = await this.prisma.instanciaWhatsapp.findUnique({
      where: { id: dto.instanciaId },
    });

    if (!instancia || instancia.organizacaoId !== organizacaoId) {
      throw new NotFoundException('Instância não encontrada');
    }

    if (instancia.status !== 'ATIVA') {
      throw new BadRequestException(
        'Instância não está ativa. Aguarde o período de aquecimento.',
      );
    }

    // Verificar horário de disparo
    const now = new Date();
    const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    if (
      currentTime < instancia.horarioInicioDisparo ||
      currentTime > instancia.horarioFimDisparo
    ) {
      throw new BadRequestException(
        `Fora do horário de disparo (${instancia.horarioInicioDisparo} - ${instancia.horarioFimDisparo})`,
      );
    }

    // Verificar dia da semana
    const diasPermitidos = instancia.diasSemanaDisparo.split(',').map(Number);
    if (!diasPermitidos.includes(now.getDay())) {
      throw new BadRequestException('Dia não permitido para disparos');
    }

    // Buscar leads
    const leads = await this.prisma.lead.findMany({
      where: {
        id: { in: dto.leadIds },
        organizacaoId,
        whatsapp: { not: null },
      },
    });

    if (leads.length === 0) {
      throw new BadRequestException('Nenhum lead válido encontrado');
    }

    // Contar disparos do dia
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const disparosHoje = await this.prisma.historicoMensagem.count({
      where: {
        instanciaId: instancia.id,
        enviadoEm: { gte: startOfDay },
      },
    });

    const disponivel = instancia.limiteDisparosDiarios - disparosHoje;
    if (disponivel <= 0) {
      throw new BadRequestException('Limite diário de disparos atingido');
    }

    const leadsParaEnviar = leads.slice(0, disponivel);
    let disparosAgendados = 0;
    const evolutionUrl = this.configService.get<string>('EVOLUTION_API_URL');
    const evolutionKey = this.configService.get<string>('EVOLUTION_API_KEY');

    for (const lead of leadsParaEnviar) {
      // Personalizar mensagem
      const mensagem = dto.mensagemTemplate
        .replace(/\{\{nome\}\}/g, lead.nome)
        .replace(/\{\{email\}\}/g, lead.email || '')
        .replace(/\{\{whatsapp\}\}/g, lead.whatsapp || '');

      // Calcular delay baseado no intervalo
      const delayMin = Math.floor(
        Math.random() *
          (instancia.intervaloMaximoMin - instancia.intervaloMinimoMin + 1) +
          instancia.intervaloMinimoMin,
      );

      // Registrar no histórico
      await this.prisma.historicoMensagem.create({
        data: {
          instanciaId: instancia.id,
          numeroDestino: lead.whatsapp!,
          mensagem,
          statusEnvio: 'pending',
        },
      });

      // Tentar enviar via Evolution API
      try {
        await fetch(
          `${evolutionUrl}/message/sendText/${instancia.instanceKey}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              apikey: evolutionKey || '',
            },
            body: JSON.stringify({
              number: lead.whatsapp,
              text: mensagem,
              delay: delayMin * 60 * 1000,
            }),
          },
        );
      } catch (error) {
        console.error('Erro ao enviar mensagem:', error);
      }

      disparosAgendados++;
    }

    return { disparosAgendados, leadsTotal: leads.length };
  }
}
