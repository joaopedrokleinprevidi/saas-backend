import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';

@Injectable()
export class LogoutUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(userId: string, refreshToken?: string): Promise<void> {
    if (refreshToken) {
      // Remove apenas o token específico
      await this.prisma.refreshToken.deleteMany({
        where: {
          usuarioId: userId,
          token: refreshToken,
        },
      });
    } else {
      // Remove todos os tokens do usuário
      await this.prisma.refreshToken.deleteMany({
        where: { usuarioId: userId },
      });
    }
  }
}
