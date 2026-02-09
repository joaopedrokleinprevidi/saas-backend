import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';
import { TokenService } from '../../../infrastructure/auth/token.service';
import { RefreshTokenDto } from '../../dtos/auth.dto';

export interface RefreshTokenResult {
  accessToken: string;
  refreshToken: string;
}

@Injectable()
export class RefreshTokenUseCase {
  constructor(
    private readonly prisma: PrismaService,
    private readonly tokenService: TokenService,
  ) {}

  async execute(dto: RefreshTokenDto): Promise<RefreshTokenResult> {
    // 1. Validar token no banco
    const storedToken = await this.prisma.refreshToken.findUnique({
      where: { token: dto.refreshToken },
      include: {
        usuario: {
          include: {
            vinculos: {
              where: { status: 'ATIVO' },
              include: { organizacao: true },
            },
          },
        },
      },
    });

    if (!storedToken) {
      throw new UnauthorizedException('Refresh token inválido');
    }

    // 2. Verificar expiração
    if (new Date() > storedToken.expiresAt) {
      await this.prisma.refreshToken.delete({
        where: { id: storedToken.id },
      });
      throw new UnauthorizedException('Refresh token expirado');
    }

    // Verificar usuário e organização ativos
    const usuario = storedToken.usuario;
    if (usuario.status !== 'ATIVO') {
      throw new UnauthorizedException('Usuário inativo');
    }

    const vinculo = usuario.vinculos.find(
      (v) => v.organizacaoId === storedToken.organizacaoId,
    );
    if (!vinculo || vinculo.organizacao.status !== 'ATIVO') {
      throw new UnauthorizedException('Organização inativa');
    }

    // 3. Gerar novo access token
    const accessToken = await this.tokenService.generateAccessToken({
      sub: usuario.id,
      organizacaoId: vinculo.organizacaoId,
      role: vinculo.role,
      tokenVersion: 1,
    });

    // 4. Rotacionar refresh token
    const { token: newRefreshToken, expiresAt } =
      await this.tokenService.generateRefreshToken();

    await this.prisma.$transaction([
      this.prisma.refreshToken.delete({ where: { id: storedToken.id } }),
      this.prisma.refreshToken.create({
        data: {
          token: newRefreshToken,
          usuarioId: usuario.id,
          organizacaoId: vinculo.organizacaoId,
          expiresAt,
        },
      }),
    ]);

    return {
      accessToken,
      refreshToken: newRefreshToken,
    };
  }
}
