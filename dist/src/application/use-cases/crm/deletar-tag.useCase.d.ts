import { PrismaService } from '../../../infrastructure/prisma';
export declare class DeletarTagUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(organizacaoId: string, tagId: string): Promise<{
        message: string;
    }>;
}
