import { CriarUsuarioUseCase, LoginUseCase, RefreshTokenUseCase, BuscarUsuarioLogadoUseCase, LogoutUseCase } from '../../../application/use-cases/auth';
import { RegistrarDto, LoginDto, RefreshTokenDto, AuthResponseDto, MeResponseDto } from '../../../application/dtos/auth.dto';
export declare class AuthController {
    private readonly criarUsuarioUseCase;
    private readonly loginUseCase;
    private readonly refreshTokenUseCase;
    private readonly buscarUsuarioLogadoUseCase;
    private readonly logoutUseCase;
    constructor(criarUsuarioUseCase: CriarUsuarioUseCase, loginUseCase: LoginUseCase, refreshTokenUseCase: RefreshTokenUseCase, buscarUsuarioLogadoUseCase: BuscarUsuarioLogadoUseCase, logoutUseCase: LogoutUseCase);
    registrar(dto: RegistrarDto): Promise<{
        usuarioId: string;
        organizacaoId: string;
        message: string;
    }>;
    login(dto: LoginDto): Promise<AuthResponseDto>;
    refresh(dto: RefreshTokenDto): Promise<import("../../../application/use-cases/auth").RefreshTokenResult>;
    me(userId: string, organizacaoId: string): Promise<MeResponseDto>;
    logout(userId: string, body: {
        refreshToken?: string;
    }): Promise<{
        message: string;
    }>;
}
