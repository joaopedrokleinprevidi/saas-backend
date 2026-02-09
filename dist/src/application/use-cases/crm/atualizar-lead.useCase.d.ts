import { PrismaService } from '../../../infrastructure/prisma';
import { AtualizarLeadDto } from '../../dtos/crm.dto';
export declare class AtualizarLeadUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(organizacaoId: string, leadId: string, dto: AtualizarLeadDto): Promise<{
        tags: ({
            tag: {
                id: string;
                nome: string;
                criadoEm: Date;
                atualizadoEm: Date;
                organizacaoId: string;
                cor: string;
            };
        } & {
            criadoEm: Date;
            tagId: string;
            leadId: string;
        })[];
    } & {
        id: string;
        nome: string;
        criadoEm: Date;
        atualizadoEm: Date;
        email: string | null;
        organizacaoId: string;
        endereco: string | null;
        whatsapp: string | null;
    }>;
}
