export declare class CriarInstanciaWhatsappDto {
    nome: string;
}
export declare class AtualizarConfiguracoesDisparoDto {
    limiteDisparosDiarios?: number;
    intervaloMinimoMin?: number;
    intervaloMaximoMin?: number;
    horarioInicioDisparo?: string;
    horarioFimDisparo?: string;
    diasSemanaDisparo?: string;
}
export declare class IniciarCampanhaDto {
    instanciaId: string;
    leadIds: string[];
    mensagemTemplate: string;
}
