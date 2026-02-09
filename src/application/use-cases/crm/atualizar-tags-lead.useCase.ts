import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';

@Injectable()
export class AtualizarTagsLeadUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(organizacaoId: string, leadId: string, tagIds: string[]) {
    // 1. Verificar se o lead pertence à organização
    const lead = await this.prisma.lead.findUnique({
      where: { id: leadId },
    });

    if (!lead) {
      throw new NotFoundException('Lead não encontrado');
    }

    if (lead.organizacaoId !== organizacaoId) {
      throw new ForbiddenException('Lead não pertence a esta organização');
    }

    // 2. Validar que todas as tags pertencem à mesma organização
    if (tagIds.length > 0) {
      const tags = await this.prisma.tag.findMany({
        where: {
          id: { in: tagIds },
          organizacaoId,
        },
      });

      if (tags.length !== tagIds.length) {
        throw new ForbiddenException(
          'Uma ou mais tags não pertencem a esta organização',
        );
      }
    }

    // 3. Remover tags antigas e adicionar novas em transação
    await this.prisma.$transaction([
      this.prisma.leadTag.deleteMany({
        where: { leadId },
      }),
      ...tagIds.map((tagId) =>
        this.prisma.leadTag.create({
          data: { leadId, tagId },
        }),
      ),
    ]);

    // 4. Retornar lead atualizado
    return this.prisma.lead.findUnique({
      where: { id: leadId },
      include: {
        tags: { include: { tag: true } },
      },
    });
  }
}
