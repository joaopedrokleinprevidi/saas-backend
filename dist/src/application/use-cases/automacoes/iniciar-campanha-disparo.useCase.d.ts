import { PrismaService } from '../../../infrastructure/prisma';
import { ConfigService } from '@nestjs/config';
import { IniciarCampanhaDto } from '../../dtos/automacoes.dto';
export declare class IniciarCampanhaDisparoUseCase {
    private readonly prisma;
    private readonly configService;
    constructor(prisma: PrismaService, configService: ConfigService);
    execute(organizacaoId: string, dto: IniciarCampanhaDto): Promise<{
        disparosAgendados: number;
        leadsTotal: number;
    }>;
}
