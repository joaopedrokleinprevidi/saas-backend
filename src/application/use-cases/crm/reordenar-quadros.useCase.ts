import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';
import { ReordenarQuadrosDto } from '../../dtos/crm.dto';

@Injectable()
export class ReordenarQuadrosUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(organizacaoId: string, dto: ReordenarQuadrosDto) {
    // Atualizar order de cada quadro em transação
    await this.prisma.$transaction(
      dto.quadrosOrdenados.map((item) =>
        this.prisma.quadroKanban.updateMany({
          where: {
            id: item.id,
            organizacaoId,
          },
          data: { order: item.order },
        }),
      ),
    );

    return { message: 'Quadros reordenados com sucesso' };
  }
}
