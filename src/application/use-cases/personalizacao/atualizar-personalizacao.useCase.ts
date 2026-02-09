import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';
import {
  AtualizarPersonalizacaoDto,
  PersonalizacaoResponseDto,
} from '../../dtos/personalizacao.dto';

@Injectable()
export class AtualizarPersonalizacaoUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(
    organizacaoId: string,
    dto: AtualizarPersonalizacaoDto,
  ): Promise<PersonalizacaoResponseDto> {
    const organizacao = await this.prisma.organizacao.findUnique({
      where: { id: organizacaoId },
    });

    if (!organizacao) {
      throw new NotFoundException('Organização não encontrada');
    }

    const atualizada = await this.prisma.organizacao.update({
      where: { id: organizacaoId },
      data: dto,
    });

    return {
      id: atualizada.id,
      nome: atualizada.nome,
      dominio: atualizada.dominio,
      logo: atualizada.logo,
      corPrincipal: atualizada.corPrincipal,
      corSecundaria: atualizada.corSecundaria,
    };
  }
}
