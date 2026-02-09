import { PrismaService } from '../../../infrastructure/prisma';
export declare class ListarInstanciasWhatsappUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(organizacaoId: string): Promise<{
        id: string;
        nome: string;
        status: string;
        criadoEm: Date;
        atualizadoEm: Date;
        organizacaoId: string;
        instanceKey: string;
        qrCode: string | null;
        limiteDisparosDiarios: number;
        intervaloMinimoMin: number;
        intervaloMaximoMin: number;
        horarioInicioDisparo: string;
        horarioFimDisparo: string;
        diasSemanaDisparo: string;
        dataConexao: Date | null;
        dataAquecimentoFim: Date | null;
    }[]>;
}
