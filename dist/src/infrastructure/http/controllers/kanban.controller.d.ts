import { CriarQuadroKanbanUseCase, ListarQuadrosKanbanUseCase, AtualizarQuadroKanbanUseCase, DeletarQuadroKanbanUseCase, ReordenarQuadrosUseCase } from '../../../application/use-cases/crm';
import { CriarQuadroKanbanDto, AtualizarQuadroKanbanDto, ReordenarQuadrosDto } from '../../../application/dtos/crm.dto';
export declare class KanbanController {
    private readonly criarQuadroKanbanUseCase;
    private readonly listarQuadrosKanbanUseCase;
    private readonly atualizarQuadroKanbanUseCase;
    private readonly deletarQuadroKanbanUseCase;
    private readonly reordenarQuadrosUseCase;
    constructor(criarQuadroKanbanUseCase: CriarQuadroKanbanUseCase, listarQuadrosKanbanUseCase: ListarQuadrosKanbanUseCase, atualizarQuadroKanbanUseCase: AtualizarQuadroKanbanUseCase, deletarQuadroKanbanUseCase: DeletarQuadroKanbanUseCase, reordenarQuadrosUseCase: ReordenarQuadrosUseCase);
    criar(orgId: string, dto: CriarQuadroKanbanDto): Promise<{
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
    listar(orgId: string): Promise<import("../../../application/use-cases/crm").QuadroComLeads[]>;
    atualizar(orgId: string, id: string, dto: AtualizarQuadroKanbanDto): Promise<{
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
    deletar(orgId: string, id: string): Promise<{
        message: string;
    }>;
    reordenar(orgId: string, dto: ReordenarQuadrosDto): Promise<{
        message: string;
    }>;
}
