import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../../infrastructure/prisma';
import { ExtrairLeadsGoogleMapsDto } from '../../dtos/crm.dto';
export declare class ExtrairLeadsGoogleMapsUseCase {
    private readonly prisma;
    private readonly configService;
    constructor(prisma: PrismaService, configService: ConfigService);
    execute(organizacaoId: string, dto: ExtrairLeadsGoogleMapsDto): Promise<{
        leadsCriados: number;
        leadsIgnorados: number;
        erro: string;
    } | {
        leadsCriados: number;
        leadsIgnorados: number;
        erro?: undefined;
    }>;
}
