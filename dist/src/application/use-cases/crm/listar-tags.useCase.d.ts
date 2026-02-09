import { PrismaService } from '../../../infrastructure/prisma';
export declare class ListarTagsUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(organizacaoId: string): Promise<({
        _count: {
            leads: number;
        };
    } & {
        id: string;
        nome: string;
        criadoEm: Date;
        atualizadoEm: Date;
        organizacaoId: string;
        cor: string;
    })[]>;
}
