import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';

@Injectable()
export class DeletarQuadroKanbanUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(organizacaoId: string, quadroId: string) {
    const quadro = await this.prisma.quadroKanban.findUnique({
      where: { id: quadroId },
    });

    if (!quadro) {
      throw new NotFoundException('Quadro não encontrado');
    }

    if (quadro.organizacaoId !== organizacaoId) {
      throw new ForbiddenException('Quadro não pertence a esta organização');
    }

    await this.prisma.quadroKanban.delete({
      where: { id: quadroId },
    });

    return { message: 'Quadro deletado com sucesso' };
  }
}
