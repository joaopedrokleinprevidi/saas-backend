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
exports.AtualizarPersonalizacaoUseCase = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../../../infrastructure/prisma");
let AtualizarPersonalizacaoUseCase = class AtualizarPersonalizacaoUseCase {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async execute(organizacaoId, dto) {
        const organizacao = await this.prisma.organizacao.findUnique({
            where: { id: organizacaoId },
        });
        if (!organizacao) {
            throw new common_1.NotFoundException('Organização não encontrada');
        }
        const atualizada = await this.prisma.organizacao.update({
            where: { id: organizacaoId },
            data: dto,
        });
        return {
            id: atualizada.id,
            nome: atualizada.nome,
            dominio: atualizada.dominio,
            logo: atualizada.logo,
            corPrincipal: atualizada.corPrincipal,
            corSecundaria: atualizada.corSecundaria,
        };
    }
};
exports.AtualizarPersonalizacaoUseCase = AtualizarPersonalizacaoUseCase;
exports.AtualizarPersonalizacaoUseCase = AtualizarPersonalizacaoUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService])
], AtualizarPersonalizacaoUseCase);
//# sourceMappingURL=atualizar-personalizacao.useCase.js.map