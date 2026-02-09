import { PrismaService } from '../../../infrastructure/prisma';
import { MeResponseDto } from '../../dtos/auth.dto';
export declare class BuscarUsuarioLogadoUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(userId: string, organizacaoId: string): Promise<MeResponseDto>;
}
