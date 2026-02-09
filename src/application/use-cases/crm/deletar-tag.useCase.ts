import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';

@Injectable()
export class DeletarTagUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(organizacaoId: string, tagId: string) {
    const tag = await this.prisma.tag.findUnique({
      where: { id: tagId },
    });

    if (!tag) {
      throw new NotFoundException('Tag não encontrada');
    }

    if (tag.organizacaoId !== organizacaoId) {
      throw new ForbiddenException('Tag não pertence a esta organização');
    }

    await this.prisma.tag.delete({
      where: { id: tagId },
    });

    return { message: 'Tag deletada com sucesso' };
  }
}
