export declare class CriarLeadDto {
    nome: string;
    email?: string;
    endereco?: string;
    whatsapp?: string;
}
export declare class AtualizarLeadDto {
    nome?: string;
    email?: string;
    endereco?: string;
    whatsapp?: string;
}
export declare class AtualizarTagsLeadDto {
    tagIds: string[];
}
export declare class FiltrosLeadDto {
    dataInicio?: Date;
    dataFim?: Date;
    tagIds?: string[];
    page?: number;
    limit?: number;
}
export declare class ExtrairLeadsGoogleMapsDto {
    query: string;
    localizacao: string;
    maxResults?: number;
}
export declare class CriarTagDto {
    nome: string;
    cor?: string;
}
export declare class AtualizarTagDto {
    nome?: string;
    cor?: string;
}
export declare class CriarQuadroKanbanDto {
    tagId: string;
    titulo: string;
    order?: number;
}
export declare class AtualizarQuadroKanbanDto {
    titulo?: string;
}
export declare class ReordenarQuadrosDto {
    quadrosOrdenados: {
        id: string;
        order: number;
    }[];
}
