import { PrismaService } from '../../../infrastructure/prisma';
import { TokenService } from '../../../infrastructure/auth/token.service';
import { RefreshTokenDto } from '../../dtos/auth.dto';
export interface RefreshTokenResult {
    accessToken: string;
    refreshToken: string;
}
export declare class RefreshTokenUseCase {
    private readonly prisma;
    private readonly tokenService;
    constructor(prisma: PrismaService, tokenService: TokenService);
    execute(dto: RefreshTokenDto): Promise<RefreshTokenResult>;
}
