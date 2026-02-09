import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';
import { PersonalizacaoResponseDto } from '../../dtos/personalizacao.dto';

@Injectable()
export class BuscarPersonalizacaoUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(organizacaoId: string): Promise<PersonalizacaoResponseDto> {
    const organizacao = await this.prisma.organizacao.findUnique({
      where: { id: organizacaoId },
    });

    if (!organizacao) {
      throw new NotFoundException('Organização não encontrada');
    }

    return {
      id: organizacao.id,
      nome: organizacao.nome,
      dominio: organizacao.dominio,
      logo: organizacao.logo,
      corPrincipal: organizacao.corPrincipal,
      corSecundaria: organizacao.corSecundaria,
    };
  }
}
