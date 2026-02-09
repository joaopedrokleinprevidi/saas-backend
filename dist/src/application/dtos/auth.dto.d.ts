export declare class RegistrarDto {
    nome: string;
    email: string;
    senha: string;
}
export declare class LoginDto {
    email: string;
    senha: string;
}
export declare class RefreshTokenDto {
    refreshToken: string;
}
export declare class AuthResponseDto {
    accessToken: string;
    refreshToken: string;
    usuario: {
        id: string;
        nome: string;
        email: string;
        role: string;
        organizacao: {
            id: string;
            nome: string;
            logo: string | null;
            corPrincipal: string;
            corSecundaria: string;
        };
    };
}
export declare class MeResponseDto {
    id: string;
    nome: string;
    email: string;
    role: string;
    organizacao: {
        id: string;
        nome: string;
        dominio: string;
        logo: string | null;
        corPrincipal: string;
        corSecundaria: string;
    };
}
