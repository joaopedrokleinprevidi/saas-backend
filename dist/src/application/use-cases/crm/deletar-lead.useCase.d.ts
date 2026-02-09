import { PrismaService } from '../../../infrastructure/prisma';
export declare class DeletarLeadUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(organizacaoId: string, leadId: string): Promise<{
        message: string;
    }>;
}
