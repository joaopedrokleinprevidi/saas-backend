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
exports.BuscarUsuarioLogadoUseCase = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../../../infrastructure/prisma");
let BuscarUsuarioLogadoUseCase = class BuscarUsuarioLogadoUseCase {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async execute(userId, organizacaoId) {
        const vinculo = await this.prisma.vinculo.findFirst({
            where: {
                usuarioId: userId,
                organizacaoId: organizacaoId,
                status: 'ATIVO',
            },
            include: {
                usuario: true,
                organizacao: true,
            },
        });
        if (!vinculo) {
            throw new common_1.NotFoundException('Usuário não encontrado');
        }
        return {
            id: vinculo.usuario.id,
            nome: vinculo.usuario.nome,
            email: vinculo.usuario.email,
            role: vinculo.role,
            organizacao: {
                id: vinculo.organizacao.id,
                nome: vinculo.organizacao.nome,
                dominio: vinculo.organizacao.dominio,
                logo: vinculo.organizacao.logo,
                corPrincipal: vinculo.organizacao.corPrincipal,
                corSecundaria: vinculo.organizacao.corSecundaria,
            },
        };
    }
};
exports.BuscarUsuarioLogadoUseCase = BuscarUsuarioLogadoUseCase;
exports.BuscarUsuarioLogadoUseCase = BuscarUsuarioLogadoUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService])
], BuscarUsuarioLogadoUseCase);
//# sourceMappingURL=buscar-usuario-logado.useCase.js.map