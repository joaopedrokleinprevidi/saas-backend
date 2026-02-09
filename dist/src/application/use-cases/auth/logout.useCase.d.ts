import { PrismaService } from '../../../infrastructure/prisma';
export declare class LogoutUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(userId: string, refreshToken?: string): Promise<void>;
}
