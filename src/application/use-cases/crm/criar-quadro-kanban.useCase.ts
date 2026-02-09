import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';
import { CriarQuadroKanbanDto } from '../../dtos/crm.dto';

@Injectable()
export class CriarQuadroKanbanUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(organizacaoId: string, dto: CriarQuadroKanbanDto) {
    // Validar que tagId pertence à organização
    const tag = await this.prisma.tag.findUnique({
      where: { id: dto.tagId },
    });

    if (!tag || tag.organizacaoId !== organizacaoId) {
      throw new NotFoundException('Tag não encontrada');
    }

    // Verificar se já existe quadro com essa tag
    const existente = await this.prisma.quadroKanban.findUnique({
      where: {
        organizacaoId_tagId: {
          organizacaoId,
          tagId: dto.tagId,
        },
      },
    });

    if (existente) {
      throw new ConflictException('Já existe um quadro para esta tag');
    }

    // Calcular order se não fornecido
    let order = dto.order;
    if (order === undefined) {
      const maxOrder = await this.prisma.quadroKanban.findFirst({
        where: { organizacaoId },
        orderBy: { order: 'desc' },
        select: { order: true },
      });
      order = (maxOrder?.order ?? -1) + 1;
    }

    return this.prisma.quadroKanban.create({
      data: {
        organizacaoId,
        tagId: dto.tagId,
        titulo: dto.titulo,
        order,
      },
      include: {
        tag: true,
      },
    });
  }
}
