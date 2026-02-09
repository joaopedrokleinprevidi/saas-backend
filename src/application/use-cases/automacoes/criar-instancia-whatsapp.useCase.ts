import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../../infrastructure/prisma';
import { CriarInstanciaWhatsappDto } from '../../dtos/automacoes.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class CriarInstanciaWhatsappUseCase {
  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  async execute(organizacaoId: string, dto: CriarInstanciaWhatsappDto) {
    const evolutionUrl = this.configService.get<string>('EVOLUTION_API_URL');
    const evolutionKey = this.configService.get<string>('EVOLUTION_API_KEY');

    const instanceKey = `inst_${uuidv4().slice(0, 8)}`;
    let qrCode: string | null = null;

    try {
      // Chamar Evolution API para criar instância
      const response = await fetch(`${evolutionUrl}/instance/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: evolutionKey || '',
        },
        body: JSON.stringify({
          instanceName: instanceKey,
          qrcode: true,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        qrCode = data.qrcode?.base64 || data.qrcode || null;
      }
    } catch (error) {
      console.error('Erro ao criar instância na Evolution API:', error);
      // Continua mesmo sem Evolution API para desenvolvimento
    }

    // Criar registro no banco
    const instancia = await this.prisma.instanciaWhatsapp.create({
      data: {
        organizacaoId,
        nome: dto.nome,
        instanceKey,
        qrCode,
        status: 'DESCONECTADA',
      },
    });

    return instancia;
  }
}
