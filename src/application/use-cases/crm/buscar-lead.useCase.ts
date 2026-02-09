import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';

@Injectable()
export class BuscarLeadUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(organizacaoId: string, leadId: string) {
    const lead = await this.prisma.lead.findUnique({
      where: { id: leadId },
      include: {
        tags: { include: { tag: true } },
      },
    });

    if (!lead) {
      throw new NotFoundException('Lead não encontrado');
    }

    if (lead.organizacaoId !== organizacaoId) {
      throw new ForbiddenException('Lead não pertence a esta organização');
    }

    return lead;
  }
}
