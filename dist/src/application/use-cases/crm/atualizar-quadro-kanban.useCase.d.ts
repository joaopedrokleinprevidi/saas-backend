import { PrismaService } from '../../../infrastructure/prisma';
import { AtualizarQuadroKanbanDto } from '../../dtos/crm.dto';
export declare class AtualizarQuadroKanbanUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(organizacaoId: string, quadroId: string, dto: AtualizarQuadroKanbanDto): Promise<{
        tag: {
            id: string;
            nome: string;
            criadoEm: Date;
            atualizadoEm: Date;
            organizacaoId: string;
            cor: string;
        };
    } & {
        id: string;
        criadoEm: Date;
        atualizadoEm: Date;
        organizacaoId: string;
        titulo: string;
        order: number;
        tagId: string;
    }>;
}
