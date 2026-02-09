import { PrismaService } from '../../../infrastructure/prisma';
import { HashService } from '../../../infrastructure/auth/hash.service';
import { RegistrarDto } from '../../dtos/auth.dto';
export interface CriarUsuarioResult {
    usuarioId: string;
    organizacaoId: string;
}
export declare class CriarUsuarioUseCase {
    private readonly prisma;
    private readonly hashService;
    constructor(prisma: PrismaService, hashService: HashService);
    execute(dto: RegistrarDto): Promise<CriarUsuarioResult>;
}
