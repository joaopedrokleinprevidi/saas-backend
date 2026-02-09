import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';

@Injectable()
export class ListarTagsUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(organizacaoId: string) {
    return this.prisma.tag.findMany({
      where: { organizacaoId },
      orderBy: { criadoEm: 'asc' },
      include: {
        _count: {
          select: { leads: true },
        },
      },
    });
  }
}
