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
exports.LoginUseCase = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../../../infrastructure/prisma");
const hash_service_1 = require("../../../infrastructure/auth/hash.service");
const token_service_1 = require("../../../infrastructure/auth/token.service");
let LoginUseCase = class LoginUseCase {
    prisma;
    hashService;
    tokenService;
    constructor(prisma, hashService, tokenService) {
        this.prisma = prisma;
        this.hashService = hashService;
        this.tokenService = tokenService;
    }
    async execute(dto) {
        const usuario = await this.prisma.usuario.findUnique({
            where: { email: dto.email },
        });
        if (!usuario || usuario.status !== 'ATIVO') {
            throw new common_1.UnauthorizedException('Credenciais inválidas');
        }
        const senhaValida = await this.hashService.compare(dto.senha, usuario.senha);
        if (!senhaValida) {
            throw new common_1.UnauthorizedException('Credenciais inválidas');
        }
        const vinculo = await this.prisma.vinculo.findFirst({
            where: {
                usuarioId: usuario.id,
                status: 'ATIVO',
            },
            include: {
                organizacao: true,
            },
        });
        if (!vinculo || vinculo.organizacao.status !== 'ATIVO') {
            throw new common_1.UnauthorizedException('Usuário não possui organização ativa');
        }
        const { accessToken, refreshToken, expiresAt } = await this.tokenService.generateTokenPair({
            sub: usuario.id,
            organizacaoId: vinculo.organizacaoId,
            role: vinculo.role,
            tokenVersion: 1,
        });
        await this.prisma.refreshToken.create({
            data: {
                token: refreshToken,
                usuarioId: usuario.id,
                organizacaoId: vinculo.organizacaoId,
                expiresAt,
            },
        });
        return {
            accessToken,
            refreshToken,
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email,
                role: vinculo.role,
                organizacao: {
                    id: vinculo.organizacao.id,
                    nome: vinculo.organizacao.nome,
                    logo: vinculo.organizacao.logo,
                    corPrincipal: vinculo.organizacao.corPrincipal,
                    corSecundaria: vinculo.organizacao.corSecundaria,
                },
            },
        };
    }
};
exports.LoginUseCase = LoginUseCase;
exports.LoginUseCase = LoginUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService,
        hash_service_1.HashService,
        token_service_1.TokenService])
], LoginUseCase);
//# sourceMappingURL=login.useCase.js.map