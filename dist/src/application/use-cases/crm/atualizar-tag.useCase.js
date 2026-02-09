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
exports.AtualizarTagUseCase = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../../../infrastructure/prisma");
let AtualizarTagUseCase = class AtualizarTagUseCase {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async execute(organizacaoId, tagId, dto) {
        const tag = await this.prisma.tag.findUnique({
            where: { id: tagId },
        });
        if (!tag) {
            throw new common_1.NotFoundException('Tag não encontrada');
        }
        if (tag.organizacaoId !== organizacaoId) {
            throw new common_1.ForbiddenException('Tag não pertence a esta organização');
        }
        if (dto.nome && dto.nome !== tag.nome) {
            const existente = await this.prisma.tag.findUnique({
                where: {
                    organizacaoId_nome: {
                        organizacaoId,
                        nome: dto.nome,
                    },
                },
            });
            if (existente) {
                throw new common_1.ConflictException('Tag com este nome já existe');
            }
        }
        return this.prisma.tag.update({
            where: { id: tagId },
            data: dto,
        });
    }
};
exports.AtualizarTagUseCase = AtualizarTagUseCase;
exports.AtualizarTagUseCase = AtualizarTagUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService])
], AtualizarTagUseCase);
//# sourceMappingURL=atualizar-tag.useCase.js.map