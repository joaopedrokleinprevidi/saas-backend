import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';
import { AtualizarQuadroKanbanDto } from '../../dtos/crm.dto';

@Injectable()
export class AtualizarQuadroKanbanUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(
    organizacaoId: string,
    quadroId: string,
    dto: AtualizarQuadroKanbanDto,
  ) {
    const quadro = await this.prisma.quadroKanban.findUnique({
      where: { id: quadroId },
    });

    if (!quadro) {
      throw new NotFoundException('Quadro não encontrado');
    }

    if (quadro.organizacaoId !== organizacaoId) {
      throw new ForbiddenException('Quadro não pertence a esta organização');
    }

    return this.prisma.quadroKanban.update({
      where: { id: quadroId },
      data: dto,
      include: { tag: true },
    });
  }
}
