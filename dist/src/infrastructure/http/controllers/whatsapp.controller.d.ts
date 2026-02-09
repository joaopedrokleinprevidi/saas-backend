import { CriarInstanciaWhatsappUseCase, ListarInstanciasWhatsappUseCase, AtualizarConfiguracoesDisparoUseCase, DeletarInstanciaWhatsappUseCase, IniciarCampanhaDisparoUseCase, ProcessarWebhookEvolutionUseCase, ListarHistoricoMensagensUseCase } from '../../../application/use-cases/automacoes';
import { CriarInstanciaWhatsappDto, AtualizarConfiguracoesDisparoDto, IniciarCampanhaDto } from '../../../application/dtos/automacoes.dto';
export declare class WhatsappController {
    private readonly criarInstanciaUseCase;
    private readonly listarInstanciasUseCase;
    private readonly atualizarConfiguracoesUseCase;
    private readonly deletarInstanciaUseCase;
    private readonly iniciarCampanhaUseCase;
    private readonly listarHistoricoUseCase;
    constructor(criarInstanciaUseCase: CriarInstanciaWhatsappUseCase, listarInstanciasUseCase: ListarInstanciasWhatsappUseCase, atualizarConfiguracoesUseCase: AtualizarConfiguracoesDisparoUseCase, deletarInstanciaUseCase: DeletarInstanciaWhatsappUseCase, iniciarCampanhaUseCase: IniciarCampanhaDisparoUseCase, listarHistoricoUseCase: ListarHistoricoMensagensUseCase);
    criarInstancia(orgId: string, dto: CriarInstanciaWhatsappDto): Promise<{
        id: string;
        nome: string;
        status: string;
        criadoEm: Date;
        atualizadoEm: Date;
        organizacaoId: string;
        instanceKey: string;
        qrCode: string | null;
        limiteDisparosDiarios: number;
        intervaloMinimoMin: number;
        intervaloMaximoMin: number;
        horarioInicioDisparo: string;
        horarioFimDisparo: string;
        diasSemanaDisparo: string;
        dataConexao: Date | null;
        dataAquecimentoFim: Date | null;
    }>;
    listarInstancias(orgId: string): Promise<{
        id: string;
        nome: string;
        status: string;
        criadoEm: Date;
        atualizadoEm: Date;
        organizacaoId: string;
        instanceKey: string;
        qrCode: string | null;
        limiteDisparosDiarios: number;
        intervaloMinimoMin: number;
        intervaloMaximoMin: number;
        horarioInicioDisparo: string;
        horarioFimDisparo: string;
        diasSemanaDisparo: string;
        dataConexao: Date | null;
        dataAquecimentoFim: Date | null;
    }[]>;
    atualizarConfiguracoes(orgId: string, id: string, dto: AtualizarConfiguracoesDisparoDto): Promise<{
        id: string;
        nome: string;
        status: string;
        criadoEm: Date;
        atualizadoEm: Date;
        organizacaoId: string;
        instanceKey: string;
        qrCode: string | null;
        limiteDisparosDiarios: number;
        intervaloMinimoMin: number;
        intervaloMaximoMin: number;
        horarioInicioDisparo: string;
        horarioFimDisparo: string;
        diasSemanaDisparo: string;
        dataConexao: Date | null;
        dataAquecimentoFim: Date | null;
    }>;
    deletarInstancia(orgId: string, id: string): Promise<{
        message: string;
    }>;
    iniciarCampanha(orgId: string, dto: IniciarCampanhaDto): Promise<{
        disparosAgendados: number;
        leadsTotal: number;
    }>;
    listarHistorico(orgId: string, instanciaId?: string, page?: number, limit?: number): Promise<{
        mensagens: never[];
        total: number;
        page?: undefined;
        limit?: undefined;
        totalPages?: undefined;
    } | {
        mensagens: ({
            instancia: {
                nome: string;
            };
        } & {
            id: string;
            instanciaId: string;
            numeroDestino: string;
            mensagem: string;
            tipoMensagem: string;
            statusEnvio: string;
            enviadoEm: Date;
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
}
export declare class WebhooksController {
    private readonly processarWebhookUseCase;
    constructor(processarWebhookUseCase: ProcessarWebhookEvolutionUseCase);
    evolutionWebhook(body: any): Promise<{
        received: boolean;
        instanciaNotFound?: undefined;
        processed?: undefined;
    } | {
        received: boolean;
        instanciaNotFound: boolean;
        processed?: undefined;
    } | {
        received: boolean;
        processed: any;
        instanciaNotFound?: undefined;
    }>;
}
