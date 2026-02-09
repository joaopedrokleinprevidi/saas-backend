import { CriarTagUseCase, ListarTagsUseCase, AtualizarTagUseCase, DeletarTagUseCase } from '../../../application/use-cases/crm';
import { CriarTagDto, AtualizarTagDto } from '../../../application/dtos/crm.dto';
export declare class TagsController {
    private readonly criarTagUseCase;
    private readonly listarTagsUseCase;
    private readonly atualizarTagUseCase;
    private readonly deletarTagUseCase;
    constructor(criarTagUseCase: CriarTagUseCase, listarTagsUseCase: ListarTagsUseCase, atualizarTagUseCase: AtualizarTagUseCase, deletarTagUseCase: DeletarTagUseCase);
    criar(orgId: string, dto: CriarTagDto): Promise<{
        id: string;
        nome: string;
        criadoEm: Date;
        atualizadoEm: Date;
        organizacaoId: string;
        cor: string;
    }>;
    listar(orgId: string): Promise<({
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
    atualizar(orgId: string, id: string, dto: AtualizarTagDto): Promise<{
        id: string;
        nome: string;
        criadoEm: Date;
        atualizadoEm: Date;
        organizacaoId: string;
        cor: string;
    }>;
    deletar(orgId: string, id: string): Promise<{
        message: string;
    }>;
}
