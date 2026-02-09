import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
export interface JwtPayload {
    sub: string;
    organizacaoId: string;
    role: string;
    tokenVersion: number;
}
export interface TokenPair {
    accessToken: string;
    refreshToken: string;
    expiresAt: Date;
}
export declare class TokenService {
    private readonly jwtService;
    private readonly configService;
    constructor(jwtService: JwtService, configService: ConfigService);
    generateAccessToken(payload: JwtPayload): Promise<string>;
    generateRefreshToken(): Promise<{
        token: string;
        expiresAt: Date;
    }>;
    verifyAccessToken(token: string): Promise<JwtPayload>;
    generateTokenPair(payload: JwtPayload): Promise<TokenPair>;
}
