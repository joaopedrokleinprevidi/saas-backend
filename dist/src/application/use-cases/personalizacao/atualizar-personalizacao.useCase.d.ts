import { PrismaService } from '../../../infrastructure/prisma';
import { AtualizarPersonalizacaoDto, PersonalizacaoResponseDto } from '../../dtos/personalizacao.dto';
export declare class AtualizarPersonalizacaoUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(organizacaoId: string, dto: AtualizarPersonalizacaoDto): Promise<PersonalizacaoResponseDto>;
}
