import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';
import { MeResponseDto } from '../../dtos/auth.dto';

@Injectable()
export class BuscarUsuarioLogadoUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(userId: string, organizacaoId: string): Promise<MeResponseDto> {
    const vinculo = await this.prisma.vinculo.findFirst({
      where: {
        usuarioId: userId,
        organizacaoId: organizacaoId,
        status: 'ATIVO',
      },
      include: {
        usuario: true,
        organizacao: true,
      },
    });

    if (!vinculo) {
      throw new NotFoundException('Usuário não encontrado');
    }

    return {
      id: vinculo.usuario.id,
      nome: vinculo.usuario.nome,
      email: vinculo.usuario.email,
      role: vinculo.role,
      organizacao: {
        id: vinculo.organizacao.id,
        nome: vinculo.organizacao.nome,
        dominio: vinculo.organizacao.dominio,
        logo: vinculo.organizacao.logo,
        corPrincipal: vinculo.organizacao.corPrincipal,
        corSecundaria: vinculo.organizacao.corSecundaria,
      },
    };
  }
}
