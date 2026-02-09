import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';
import { CriarLeadDto } from '../../dtos/crm.dto';

@Injectable()
export class CriarLeadUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(organizacaoId: string, dto: CriarLeadDto) {
    return this.prisma.lead.create({
      data: {
        organizacaoId,
        nome: dto.nome,
        email: dto.email,
        endereco: dto.endereco,
        whatsapp: dto.whatsapp,
      },
      include: {
        tags: { include: { tag: true } },
      },
    });
  }
}
