import { PrismaService } from '../../../infrastructure/prisma';
export interface QuadroComLeads {
    id: string;
    titulo: string;
    order: number;
    tag: {
        id: string;
        nome: string;
        cor: string;
    };
    leads: any[];
}
export declare class ListarQuadrosKanbanUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(organizacaoId: string): Promise<QuadroComLeads[]>;
}
