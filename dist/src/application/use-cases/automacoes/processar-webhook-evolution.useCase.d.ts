import { PrismaService } from '../../../infrastructure/prisma';
export declare class ProcessarWebhookEvolutionUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(body: any): Promise<{
        received: boolean;
        instanciaNotFound?: undefined;
        processed?: undefined;
    } | {
        received: boolean;
        instanciaNotFound: boolean;
        processed?: undefined;
    } | {
        received: boolean;
        processed: any;
        instanciaNotFound?: undefined;
    }>;
}
