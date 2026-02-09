import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';
import { AtualizarTagDto } from '../../dtos/crm.dto';

@Injectable()
export class AtualizarTagUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(organizacaoId: string, tagId: string, dto: AtualizarTagDto) {
    const tag = await this.prisma.tag.findUnique({
      where: { id: tagId },
    });

    if (!tag) {
      throw new NotFoundException('Tag não encontrada');
    }

    if (tag.organizacaoId !== organizacaoId) {
      throw new ForbiddenException('Tag não pertence a esta organização');
    }

    // Verificar nome único se estiver atualizando
    if (dto.nome && dto.nome !== tag.nome) {
      const existente = await this.prisma.tag.findUnique({
        where: {
          organizacaoId_nome: {
            organizacaoId,
            nome: dto.nome,
          },
        },
      });

      if (existente) {
        throw new ConflictException('Tag com este nome já existe');
      }
    }

    return this.prisma.tag.update({
      where: { id: tagId },
      data: dto,
    });
  }
}
