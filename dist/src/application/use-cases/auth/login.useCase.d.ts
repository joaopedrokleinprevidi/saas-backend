import { PrismaService } from '../../../infrastructure/prisma';
import { HashService } from '../../../infrastructure/auth/hash.service';
import { TokenService } from '../../../infrastructure/auth/token.service';
import { LoginDto, AuthResponseDto } from '../../dtos/auth.dto';
export declare class LoginUseCase {
    private readonly prisma;
    private readonly hashService;
    private readonly tokenService;
    constructor(prisma: PrismaService, hashService: HashService, tokenService: TokenService);
    execute(dto: LoginDto): Promise<AuthResponseDto>;
}
