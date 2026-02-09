import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';

@Injectable()
export class ListarInstanciasWhatsappUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(organizacaoId: string) {
    // Buscar instâncias
    const instancias = await this.prisma.instanciaWhatsapp.findMany({
      where: { organizacaoId },
      orderBy: { criadoEm: 'desc' },
    });

    // Verificar se aquecimento terminou para cada instância
    const now = new Date();
    for (const instancia of instancias) {
      if (
        instancia.status === 'AQUECIMENTO_INICIAL' &&
        instancia.dataAquecimentoFim &&
        now > instancia.dataAquecimentoFim
      ) {
        await this.prisma.instanciaWhatsapp.update({
          where: { id: instancia.id },
          data: { status: 'ATIVA' },
        });
        instancia.status = 'ATIVA';
      }
    }

    return instancias;
  }
}
