import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';
import { HashService } from '../../../infrastructure/auth/hash.service';
import { RegistrarDto } from '../../dtos/auth.dto';

export interface CriarUsuarioResult {
  usuarioId: string;
  organizacaoId: string;
}

@Injectable()
export class CriarUsuarioUseCase {
  constructor(
    private readonly prisma: PrismaService,
    private readonly hashService: HashService,
  ) {}

  async execute(dto: RegistrarDto): Promise<CriarUsuarioResult> {
    // 1. Validar email único
    const usuarioExistente = await this.prisma.usuario.findUnique({
      where: { email: dto.email },
    });

    if (usuarioExistente) {
      throw new ConflictException('Email já está em uso');
    }

    // 2. Hash da senha
    const senhaHash = await this.hashService.hash(dto.senha);

    // 3. Criar usuário, organização e vínculo em transação
    const result = await this.prisma.$transaction(async (tx) => {
      // Criar usuário
      const usuario = await tx.usuario.create({
        data: {
          nome: dto.nome,
          email: dto.email,
          senha: senhaHash,
        },
      });

      // Criar organização com nome = email (domínio temporário)
      const dominio =
        dto.email
          .split('@')[0]
          .toLowerCase()
          .replace(/[^a-z0-9]/g, '') + '.localhost';
      const organizacao = await tx.organizacao.create({
        data: {
          nome: dto.nome,
          dominio: dominio,
        },
      });

      // Criar vínculo com role OWNER
      await tx.vinculo.create({
        data: {
          usuarioId: usuario.id,
          organizacaoId: organizacao.id,
          role: 'OWNER',
        },
      });

      return {
        usuarioId: usuario.id,
        organizacaoId: organizacao.id,
      };
    });

    return result;
  }
}
