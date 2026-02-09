import { PrismaService } from '../../../infrastructure/prisma';
export declare class ListarHistoricoMensagensUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(organizacaoId: string, instanciaId?: string, page?: number, limit?: number): Promise<{
        mensagens: never[];
        total: number;
        page?: undefined;
        limit?: undefined;
        totalPages?: undefined;
    } | {
        mensagens: ({
            instancia: {
                nome: string;
            };
        } & {
            id: string;
            instanciaId: string;
            numeroDestino: string;
            mensagem: string;
            tipoMensagem: string;
            statusEnvio: string;
            enviadoEm: Date;
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
}
