import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';
import { CriarTagDto } from '../../dtos/crm.dto';

@Injectable()
export class CriarTagUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(organizacaoId: string, dto: CriarTagDto) {
    // Validar nome único na organização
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

    return this.prisma.tag.create({
      data: {
        organizacaoId,
        nome: dto.nome,
        cor: dto.cor || '#6B7280',
      },
    });
  }
}
