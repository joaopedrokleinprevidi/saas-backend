import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';
import { AtualizarConfiguracoesDisparoDto } from '../../dtos/automacoes.dto';

@Injectable()
export class AtualizarConfiguracoesDisparoUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(
    organizacaoId: string,
    instanciaId: string,
    dto: AtualizarConfiguracoesDisparoDto,
  ) {
    const instancia = await this.prisma.instanciaWhatsapp.findUnique({
      where: { id: instanciaId },
    });

    if (!instancia) {
      throw new NotFoundException('Instância não encontrada');
    }

    if (instancia.organizacaoId !== organizacaoId) {
      throw new ForbiddenException('Instância não pertence a esta organização');
    }

    // Validar intervalos
    if (
      dto.intervaloMinimoMin !== undefined &&
      dto.intervaloMaximoMin !== undefined
    ) {
      if (dto.intervaloMinimoMin > dto.intervaloMaximoMin) {
        throw new BadRequestException(
          'Intervalo mínimo deve ser menor que o máximo',
        );
      }
    }

    return this.prisma.instanciaWhatsapp.update({
      where: { id: instanciaId },
      data: dto,
    });
  }
}
