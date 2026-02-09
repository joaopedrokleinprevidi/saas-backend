import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class DeletarInstanciaWhatsappUseCase {
  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  async execute(organizacaoId: string, instanciaId: string) {
    const instancia = await this.prisma.instanciaWhatsapp.findUnique({
      where: { id: instanciaId },
    });

    if (!instancia) {
      throw new NotFoundException('Instância não encontrada');
    }

    if (instancia.organizacaoId !== organizacaoId) {
      throw new ForbiddenException('Instância não pertence a esta organização');
    }

    // Tentar deletar na Evolution API
    try {
      const evolutionUrl = this.configService.get<string>('EVOLUTION_API_URL');
      const evolutionKey = this.configService.get<string>('EVOLUTION_API_KEY');

      await fetch(`${evolutionUrl}/instance/delete/${instancia.instanceKey}`, {
        method: 'DELETE',
        headers: {
          apikey: evolutionKey || '',
        },
      });
    } catch (error) {
      console.error('Erro ao deletar instância na Evolution API:', error);
    }

    await this.prisma.instanciaWhatsapp.delete({
      where: { id: instanciaId },
    });

    return { message: 'Instância deletada com sucesso' };
  }
}
