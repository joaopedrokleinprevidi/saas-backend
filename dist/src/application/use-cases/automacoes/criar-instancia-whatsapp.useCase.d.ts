import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../../infrastructure/prisma';
import { CriarInstanciaWhatsappDto } from '../../dtos/automacoes.dto';
export declare class CriarInstanciaWhatsappUseCase {
    private readonly prisma;
    private readonly configService;
    constructor(prisma: PrismaService, configService: ConfigService);
    execute(organizacaoId: string, dto: CriarInstanciaWhatsappDto): Promise<{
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
    }>;
}
