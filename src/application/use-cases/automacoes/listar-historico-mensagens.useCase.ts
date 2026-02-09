import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';

@Injectable()
export class ListarHistoricoMensagensUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(
    organizacaoId: string,
    instanciaId?: string,
    page = 1,
    limit = 50,
  ) {
    const where: any = {};

    if (instanciaId) {
      where.instanciaId = instanciaId;
      // Verificar se a instância pertence à organização
      const instancia = await this.prisma.instanciaWhatsapp.findFirst({
        where: { id: instanciaId, organizacaoId },
      });
      if (!instancia) {
        return { mensagens: [], total: 0 };
      }
    } else {
      // Todas as instâncias da organização
      const instancias = await this.prisma.instanciaWhatsapp.findMany({
        where: { organizacaoId },
        select: { id: true },
      });
      where.instanciaId = { in: instancias.map((i) => i.id) };
    }

    const [mensagens, total] = await Promise.all([
      this.prisma.historicoMensagem.findMany({
        where,
        orderBy: { enviadoEm: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
        include: {
          instancia: {
            select: { nome: true },
          },
        },
      }),
      this.prisma.historicoMensagem.count({ where }),
    ]);

    return {
      mensagens,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }
}
