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
exports.ListarLeadsUseCase = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../../../infrastructure/prisma");
let ListarLeadsUseCase = class ListarLeadsUseCase {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async execute(organizacaoId, filtros) {
        const { dataInicio, dataFim, tagIds, page = 1, limit = 20 } = filtros;
        const where = { organizacaoId };
        if (dataInicio || dataFim) {
            where.criadoEm = {};
            if (dataInicio)
                where.criadoEm.gte = dataInicio;
            if (dataFim)
                where.criadoEm.lte = dataFim;
        }
        if (tagIds && tagIds.length > 0) {
            where.tags = {
                some: {
                    tagId: { in: tagIds },
                },
            };
        }
        const [leads, total] = await Promise.all([
            this.prisma.lead.findMany({
                where,
                include: {
                    tags: { include: { tag: true } },
                },
                orderBy: { criadoEm: 'desc' },
                skip: (page - 1) * limit,
                take: limit,
            }),
            this.prisma.lead.count({ where }),
        ]);
        return {
            leads,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        };
    }
};
exports.ListarLeadsUseCase = ListarLeadsUseCase;
exports.ListarLeadsUseCase = ListarLeadsUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService])
], ListarLeadsUseCase);
//# sourceMappingURL=listar-leads.useCase.js.map