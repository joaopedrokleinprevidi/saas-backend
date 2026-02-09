import { PrismaService } from '../../../infrastructure/prisma';
export declare class DeletarQuadroKanbanUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(organizacaoId: string, quadroId: string): Promise<{
        message: string;
    }>;
}
