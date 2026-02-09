import { PrismaService } from '../../../infrastructure/prisma';
import { ReordenarQuadrosDto } from '../../dtos/crm.dto';
export declare class ReordenarQuadrosUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(organizacaoId: string, dto: ReordenarQuadrosDto): Promise<{
        message: string;
    }>;
}
