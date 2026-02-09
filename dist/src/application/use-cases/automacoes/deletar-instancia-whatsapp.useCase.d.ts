import { PrismaService } from '../../../infrastructure/prisma';
import { ConfigService } from '@nestjs/config';
export declare class DeletarInstanciaWhatsappUseCase {
    private readonly prisma;
    private readonly configService;
    constructor(prisma: PrismaService, configService: ConfigService);
    execute(organizacaoId: string, instanciaId: string): Promise<{
        message: string;
    }>;
}
