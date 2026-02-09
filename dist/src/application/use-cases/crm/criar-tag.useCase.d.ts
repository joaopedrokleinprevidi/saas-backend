import { PrismaService } from '../../../infrastructure/prisma';
import { CriarTagDto } from '../../dtos/crm.dto';
export declare class CriarTagUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(organizacaoId: string, dto: CriarTagDto): Promise<{
        id: string;
        nome: string;
        criadoEm: Date;
        atualizadoEm: Date;
        organizacaoId: string;
        cor: string;
    }>;
}
