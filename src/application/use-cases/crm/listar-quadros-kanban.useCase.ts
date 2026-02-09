import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';

export interface QuadroComLeads {
  id: string;
  titulo: string;
  order: number;
  tag: {
    id: string;
    nome: string;
    cor: string;
  };
  leads: any[];
}

@Injectable()
export class ListarQuadrosKanbanUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(organizacaoId: string): Promise<QuadroComLeads[]> {
    // 1. Buscar quadros ordenados
    const quadros = await this.prisma.quadroKanban.findMany({
      where: { organizacaoId },
      orderBy: { order: 'asc' },
      include: {
        tag: true,
      },
    });

    // 2. Buscar todos os leads da organização com suas tags
    const leads = await this.prisma.lead.findMany({
      where: { organizacaoId },
      include: {
        tags: {
          include: {
            tag: {
              include: {
                quadrosKanban: {
                  where: { organizacaoId },
                  select: { order: true, tagId: true },
                },
              },
            },
          },
        },
      },
    });

    // 3. Para cada lead, encontrar a tag de menor order entre seus quadros
    const leadsAlocados = new Set<string>();
    const quadrosComLeads: QuadroComLeads[] = quadros.map((quadro) => ({
      id: quadro.id,
      titulo: quadro.titulo,
      order: quadro.order,
      tag: {
        id: quadro.tag.id,
        nome: quadro.tag.nome,
        cor: quadro.tag.cor,
      },
      leads: [],
    }));

    for (const lead of leads) {
      // Encontrar todas as tags do lead que têm quadros
      const tagsComQuadro = lead.tags
        .filter((lt) => lt.tag.quadrosKanban.length > 0)
        .map((lt) => ({
          tagId: lt.tag.id,
          order: lt.tag.quadrosKanban[0].order,
        }));

      if (tagsComQuadro.length === 0) continue;

      // Encontrar a tag de menor order
      tagsComQuadro.sort((a, b) => a.order - b.order);
      const tagMenorOrder = tagsComQuadro[0];

      // Adicionar lead ao quadro correspondente
      const quadroIndex = quadrosComLeads.findIndex(
        (q) => q.tag.id === tagMenorOrder.tagId,
      );

      if (quadroIndex !== -1 && !leadsAlocados.has(lead.id)) {
        quadrosComLeads[quadroIndex].leads.push({
          id: lead.id,
          nome: lead.nome,
          email: lead.email,
          whatsapp: lead.whatsapp,
          criadoEm: lead.criadoEm,
          tags: lead.tags.map((lt) => ({
            id: lt.tag.id,
            nome: lt.tag.nome,
            cor: lt.tag.cor,
          })),
        });
        leadsAlocados.add(lead.id);
      }
    }

    return quadrosComLeads;
  }
}
