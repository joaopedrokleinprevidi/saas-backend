import { PrismaService } from '../../../infrastructure/prisma';
import { FiltrosLeadDto } from '../../dtos/crm.dto';
export interface ListarLeadsResult {
    leads: any[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}
export declare class ListarLeadsUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(organizacaoId: string, filtros: FiltrosLeadDto): Promise<ListarLeadsResult>;
}
