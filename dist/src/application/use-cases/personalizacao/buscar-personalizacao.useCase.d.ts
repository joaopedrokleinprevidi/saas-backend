import { PrismaService } from '../../../infrastructure/prisma';
import { PersonalizacaoResponseDto } from '../../dtos/personalizacao.dto';
export declare class BuscarPersonalizacaoUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(organizacaoId: string): Promise<PersonalizacaoResponseDto>;
}
