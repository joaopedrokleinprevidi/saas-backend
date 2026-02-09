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
exports.CriarQuadroKanbanUseCase = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../../../infrastructure/prisma");
let CriarQuadroKanbanUseCase = class CriarQuadroKanbanUseCase {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async execute(organizacaoId, dto) {
        const tag = await this.prisma.tag.findUnique({
            where: { id: dto.tagId },
        });
        if (!tag || tag.organizacaoId !== organizacaoId) {
            throw new common_1.NotFoundException('Tag não encontrada');
        }
        const existente = await this.prisma.quadroKanban.findUnique({
            where: {
                organizacaoId_tagId: {
                    organizacaoId,
                    tagId: dto.tagId,
                },
            },
        });
        if (existente) {
            throw new common_1.ConflictException('Já existe um quadro para esta tag');
        }
        let order = dto.order;
        if (order === undefined) {
            const maxOrder = await this.prisma.quadroKanban.findFirst({
                where: { organizacaoId },
                orderBy: { order: 'desc' },
                select: { order: true },
            });
            order = (maxOrder?.order ?? -1) + 1;
        }
        return this.prisma.quadroKanban.create({
            data: {
                organizacaoId,
                tagId: dto.tagId,
                titulo: dto.titulo,
                order,
            },
            include: {
                tag: true,
            },
        });
    }
};
exports.CriarQuadroKanbanUseCase = CriarQuadroKanbanUseCase;
exports.CriarQuadroKanbanUseCase = CriarQuadroKanbanUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService])
], CriarQuadroKanbanUseCase);
//# sourceMappingURL=criar-quadro-kanban.useCase.js.map