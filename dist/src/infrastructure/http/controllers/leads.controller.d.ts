import { CriarLeadUseCase, ListarLeadsUseCase, BuscarLeadUseCase, AtualizarLeadUseCase, DeletarLeadUseCase, AtualizarTagsLeadUseCase, ExtrairLeadsGoogleMapsUseCase } from '../../../application/use-cases/crm';
import { CriarLeadDto, AtualizarLeadDto, AtualizarTagsLeadDto, FiltrosLeadDto, ExtrairLeadsGoogleMapsDto } from '../../../application/dtos/crm.dto';
export declare class LeadsController {
    private readonly criarLeadUseCase;
    private readonly listarLeadsUseCase;
    private readonly buscarLeadUseCase;
    private readonly atualizarLeadUseCase;
    private readonly deletarLeadUseCase;
    private readonly atualizarTagsLeadUseCase;
    private readonly extrairLeadsGoogleMapsUseCase;
    constructor(criarLeadUseCase: CriarLeadUseCase, listarLeadsUseCase: ListarLeadsUseCase, buscarLeadUseCase: BuscarLeadUseCase, atualizarLeadUseCase: AtualizarLeadUseCase, deletarLeadUseCase: DeletarLeadUseCase, atualizarTagsLeadUseCase: AtualizarTagsLeadUseCase, extrairLeadsGoogleMapsUseCase: ExtrairLeadsGoogleMapsUseCase);
    criar(orgId: string, dto: CriarLeadDto): Promise<{
        tags: ({
            tag: {
                id: string;
                nome: string;
                criadoEm: Date;
                atualizadoEm: Date;
                organizacaoId: string;
                cor: string;
            };
        } & {
            criadoEm: Date;
            tagId: string;
            leadId: string;
        })[];
    } & {
        id: string;
        nome: string;
        criadoEm: Date;
        atualizadoEm: Date;
        email: string | null;
        organizacaoId: string;
        endereco: string | null;
        whatsapp: string | null;
    }>;
    listar(orgId: string, filtros: FiltrosLeadDto): Promise<import("../../../application/use-cases/crm").ListarLeadsResult>;
    buscar(orgId: string, id: string): Promise<{
        tags: ({
            tag: {
                id: string;
                nome: string;
                criadoEm: Date;
                atualizadoEm: Date;
                organizacaoId: string;
                cor: string;
            };
        } & {
            criadoEm: Date;
            tagId: string;
            leadId: string;
        })[];
    } & {
        id: string;
        nome: string;
        criadoEm: Date;
        atualizadoEm: Date;
        email: string | null;
        organizacaoId: string;
        endereco: string | null;
        whatsapp: string | null;
    }>;
    atualizar(orgId: string, id: string, dto: AtualizarLeadDto): Promise<{
        tags: ({
            tag: {
                id: string;
                nome: string;
                criadoEm: Date;
                atualizadoEm: Date;
                organizacaoId: string;
                cor: string;
            };
        } & {
            criadoEm: Date;
            tagId: string;
            leadId: string;
        })[];
    } & {
        id: string;
        nome: string;
        criadoEm: Date;
        atualizadoEm: Date;
        email: string | null;
        organizacaoId: string;
        endereco: string | null;
        whatsapp: string | null;
    }>;
    deletar(orgId: string, id: string): Promise<{
        message: string;
    }>;
    atualizarTags(orgId: string, id: string, dto: AtualizarTagsLeadDto): Promise<({
        tags: ({
            tag: {
                id: string;
                nome: string;
                criadoEm: Date;
                atualizadoEm: Date;
                organizacaoId: string;
                cor: string;
            };
        } & {
            criadoEm: Date;
            tagId: string;
            leadId: string;
        })[];
    } & {
        id: string;
        nome: string;
        criadoEm: Date;
        atualizadoEm: Date;
        email: string | null;
        organizacaoId: string;
        endereco: string | null;
        whatsapp: string | null;
    }) | null>;
    extrairGoogleMaps(orgId: string, dto: ExtrairLeadsGoogleMapsDto): Promise<{
        leadsCriados: number;
        leadsIgnorados: number;
        erro: string;
    } | {
        leadsCriados: number;
        leadsIgnorados: number;
        erro?: undefined;
    }>;
}
