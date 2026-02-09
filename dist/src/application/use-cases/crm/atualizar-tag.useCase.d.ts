import { PrismaService } from '../../../infrastructure/prisma';
import { AtualizarTagDto } from '../../dtos/crm.dto';
export declare class AtualizarTagUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(organizacaoId: string, tagId: string, dto: AtualizarTagDto): Promise<{
        id: string;
        nome: string;
        criadoEm: Date;
        atualizadoEm: Date;
        organizacaoId: string;
        cor: string;
    }>;
}
