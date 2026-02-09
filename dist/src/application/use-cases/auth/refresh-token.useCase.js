"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RefreshTokenUseCase = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../../../infrastructure/prisma");
const token_service_1 = require("../../../infrastructure/auth/token.service");
let RefreshTokenUseCase = class RefreshTokenUseCase {
    prisma;
    tokenService;
    constructor(prisma, tokenService) {
        this.prisma = prisma;
        this.tokenService = tokenService;
    }
    async execute(dto) {
        const storedToken = await this.prisma.refreshToken.findUnique({
            where: { token: dto.refreshToken },
            include: {
                usuario: {
                    include: {
                        vinculos: {
                            where: { status: 'ATIVO' },
                            include: { organizacao: true },
                        },
                    },
                },
            },
        });
        if (!storedToken) {
            throw new common_1.UnauthorizedException('Refresh token inválido');
        }
        if (new Date() > storedToken.expiresAt) {
            await this.prisma.refreshToken.delete({
                where: { id: storedToken.id },
            });
            throw new common_1.UnauthorizedException('Refresh token expirado');
        }
        const usuario = storedToken.usuario;
        if (usuario.status !== 'ATIVO') {
            throw new common_1.UnauthorizedException('Usuário inativo');
        }
        const vinculo = usuario.vinculos.find((v) => v.organizacaoId === storedToken.organizacaoId);
        if (!vinculo || vinculo.organizacao.status !== 'ATIVO') {
            throw new common_1.UnauthorizedException('Organização inativa');
        }
        const accessToken = await this.tokenService.generateAccessToken({
            sub: usuario.id,
            organizacaoId: vinculo.organizacaoId,
            role: vinculo.role,
            tokenVersion: 1,
        });
        const { token: newRefreshToken, expiresAt } = await this.tokenService.generateRefreshToken();
        await this.prisma.$transaction([
            this.prisma.refreshToken.delete({ where: { id: storedToken.id } }),
            this.prisma.refreshToken.create({
                data: {
                    token: newRefreshToken,
                    usuarioId: usuario.id,
                    organizacaoId: vinculo.organizacaoId,
                    expiresAt,
                },
            }),
        ]);
        return {
            accessToken,
            refreshToken: newRefreshToken,
        };
    }
};
exports.RefreshTokenUseCase = RefreshTokenUseCase;
exports.RefreshTokenUseCase = RefreshTokenUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService,
        token_service_1.TokenService])
], RefreshTokenUseCase);
//# sourceMappingURL=refresh-token.useCase.js.map