import { PrismaService } from '../../../infrastructure/prisma';
import { CriarQuadroKanbanDto } from '../../dtos/crm.dto';
export declare class CriarQuadroKanbanUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(organizacaoId: string, dto: CriarQuadroKanbanDto): Promise<{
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
