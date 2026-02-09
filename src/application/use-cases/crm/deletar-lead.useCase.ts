import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';

@Injectable()
export class DeletarLeadUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(organizacaoId: string, leadId: string) {
    const lead = await this.prisma.lead.findUnique({
      where: { id: leadId },
    });

    if (!lead) {
      throw new NotFoundException('Lead não encontrado');
    }

    if (lead.organizacaoId !== organizacaoId) {
      throw new ForbiddenException('Lead não pertence a esta organização');
    }

    await this.prisma.lead.delete({
      where: { id: leadId },
    });

    return { message: 'Lead deletado com sucesso' };
  }
}
