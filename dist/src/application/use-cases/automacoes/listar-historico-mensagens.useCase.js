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
exports.ListarHistoricoMensagensUseCase = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../../../infrastructure/prisma");
let ListarHistoricoMensagensUseCase = class ListarHistoricoMensagensUseCase {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async execute(organizacaoId, instanciaId, page = 1, limit = 50) {
        const where = {};
        if (instanciaId) {
            where.instanciaId = instanciaId;
            const instancia = await this.prisma.instanciaWhatsapp.findFirst({
                where: { id: instanciaId, organizacaoId },
            });
            if (!instancia) {
                return { mensagens: [], total: 0 };
            }
        }
        else {
            const instancias = await this.prisma.instanciaWhatsapp.findMany({
                where: { organizacaoId },
                select: { id: true },
            });
            where.instanciaId = { in: instancias.map((i) => i.id) };
        }
        const [mensagens, total] = await Promise.all([
            this.prisma.historicoMensagem.findMany({
                where,
                orderBy: { enviadoEm: 'desc' },
                skip: (page - 1) * limit,
                take: limit,
                include: {
                    instancia: {
                        select: { nome: true },
                    },
                },
            }),
            this.prisma.historicoMensagem.count({ where }),
        ]);
        return {
            mensagens,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        };
    }
};
exports.ListarHistoricoMensagensUseCase = ListarHistoricoMensagensUseCase;
exports.ListarHistoricoMensagensUseCase = ListarHistoricoMensagensUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService])
], ListarHistoricoMensagensUseCase);
//# sourceMappingURL=listar-historico-mensagens.useCase.js.map