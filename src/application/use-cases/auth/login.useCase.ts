import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';
import { HashService } from '../../../infrastructure/auth/hash.service';
import { TokenService } from '../../../infrastructure/auth/token.service';
import { LoginDto, AuthResponseDto } from '../../dtos/auth.dto';

@Injectable()
export class LoginUseCase {
  constructor(
    private readonly prisma: PrismaService,
    private readonly hashService: HashService,
    private readonly tokenService: TokenService,
  ) {}

  async execute(dto: LoginDto): Promise<AuthResponseDto> {
    // 1. Buscar usuário por email
    const usuario = await this.prisma.usuario.findUnique({
      where: { email: dto.email },
    });

    if (!usuario || usuario.status !== 'ATIVO') {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    // 2. Validar senha
    const senhaValida = await this.hashService.compare(
      dto.senha,
      usuario.senha,
    );
    if (!senhaValida) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    // 3. Buscar vínculo ativo
    const vinculo = await this.prisma.vinculo.findFirst({
      where: {
        usuarioId: usuario.id,
        status: 'ATIVO',
      },
      include: {
        organizacao: true,
      },
    });

    if (!vinculo || vinculo.organizacao.status !== 'ATIVO') {
      throw new UnauthorizedException('Usuário não possui organização ativa');
    }

    // 4 & 5. Gerar tokens
    const { accessToken, refreshToken, expiresAt } =
      await this.tokenService.generateTokenPair({
        sub: usuario.id,
        organizacaoId: vinculo.organizacaoId,
        role: vinculo.role,
        tokenVersion: 1,
      });

    // Salvar refresh token no banco
    await this.prisma.refreshToken.create({
      data: {
        token: refreshToken,
        usuarioId: usuario.id,
        organizacaoId: vinculo.organizacaoId,
        expiresAt,
      },
    });

    // 6. Retornar resposta
    return {
      accessToken,
      refreshToken,
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        role: vinculo.role,
        organizacao: {
          id: vinculo.organizacao.id,
          nome: vinculo.organizacao.nome,
          logo: vinculo.organizacao.logo,
          corPrincipal: vinculo.organizacao.corPrincipal,
          corSecundaria: vinculo.organizacao.corSecundaria,
        },
      },
    };
  }
}
