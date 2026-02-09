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
exports.ListarQuadrosKanbanUseCase = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../../../infrastructure/prisma");
let ListarQuadrosKanbanUseCase = class ListarQuadrosKanbanUseCase {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async execute(organizacaoId) {
        const quadros = await this.prisma.quadroKanban.findMany({
            where: { organizacaoId },
            orderBy: { order: 'asc' },
            include: {
                tag: true,
            },
        });
        const leads = await this.prisma.lead.findMany({
            where: { organizacaoId },
            include: {
                tags: {
                    include: {
                        tag: {
                            include: {
                                quadrosKanban: {
                                    where: { organizacaoId },
                                    select: { order: true, tagId: true },
                                },
                            },
                        },
                    },
                },
            },
        });
        const leadsAlocados = new Set();
        const quadrosComLeads = quadros.map((quadro) => ({
            id: quadro.id,
            titulo: quadro.titulo,
            order: quadro.order,
            tag: {
                id: quadro.tag.id,
                nome: quadro.tag.nome,
                cor: quadro.tag.cor,
            },
            leads: [],
        }));
        for (const lead of leads) {
            const tagsComQuadro = lead.tags
                .filter((lt) => lt.tag.quadrosKanban.length > 0)
                .map((lt) => ({
                tagId: lt.tag.id,
                order: lt.tag.quadrosKanban[0].order,
            }));
            if (tagsComQuadro.length === 0)
                continue;
            tagsComQuadro.sort((a, b) => a.order - b.order);
            const tagMenorOrder = tagsComQuadro[0];
            const quadroIndex = quadrosComLeads.findIndex((q) => q.tag.id === tagMenorOrder.tagId);
            if (quadroIndex !== -1 && !leadsAlocados.has(lead.id)) {
                quadrosComLeads[quadroIndex].leads.push({
                    id: lead.id,
                    nome: lead.nome,
                    email: lead.email,
                    whatsapp: lead.whatsapp,
                    criadoEm: lead.criadoEm,
                    tags: lead.tags.map((lt) => ({
                        id: lt.tag.id,
                        nome: lt.tag.nome,
                        cor: lt.tag.cor,
                    })),
                });
                leadsAlocados.add(lead.id);
            }
        }
        return quadrosComLeads;
    }
};
exports.ListarQuadrosKanbanUseCase = ListarQuadrosKanbanUseCase;
exports.ListarQuadrosKanbanUseCase = ListarQuadrosKanbanUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService])
], ListarQuadrosKanbanUseCase);
//# sourceMappingURL=listar-quadros-kanban.useCase.js.map