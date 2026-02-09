import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';
import { FiltrosLeadDto } from '../../dtos/crm.dto';

export interface ListarLeadsResult {
  leads: any[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

@Injectable()
export class ListarLeadsUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(
    organizacaoId: string,
    filtros: FiltrosLeadDto,
  ): Promise<ListarLeadsResult> {
    const { dataInicio, dataFim, tagIds, page = 1, limit = 20 } = filtros;

    const where: any = { organizacaoId };

    if (dataInicio || dataFim) {
      where.criadoEm = {};
      if (dataInicio) where.criadoEm.gte = dataInicio;
      if (dataFim) where.criadoEm.lte = dataFim;
    }

    if (tagIds && tagIds.length > 0) {
      where.tags = {
        some: {
          tagId: { in: tagIds },
        },
      };
    }

    const [leads, total] = await Promise.all([
      this.prisma.lead.findMany({
        where,
        include: {
          tags: { include: { tag: true } },
        },
        orderBy: { criadoEm: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.lead.count({ where }),
    ]);

    return {
      leads,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }
}
