import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';
import { AtualizarLeadDto } from '../../dtos/crm.dto';

@Injectable()
export class AtualizarLeadUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(organizacaoId: string, leadId: string, dto: AtualizarLeadDto) {
    const lead = await this.prisma.lead.findUnique({
      where: { id: leadId },
    });

    if (!lead) {
      throw new NotFoundException('Lead não encontrado');
    }

    if (lead.organizacaoId !== organizacaoId) {
      throw new ForbiddenException('Lead não pertence a esta organização');
    }

    return this.prisma.lead.update({
      where: { id: leadId },
      data: dto,
      include: {
        tags: { include: { tag: true } },
      },
    });
  }
}
