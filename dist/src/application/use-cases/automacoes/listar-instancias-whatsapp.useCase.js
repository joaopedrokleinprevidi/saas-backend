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
exports.ListarInstanciasWhatsappUseCase = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../../../infrastructure/prisma");
let ListarInstanciasWhatsappUseCase = class ListarInstanciasWhatsappUseCase {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async execute(organizacaoId) {
        const instancias = await this.prisma.instanciaWhatsapp.findMany({
            where: { organizacaoId },
            orderBy: { criadoEm: 'desc' },
        });
        const now = new Date();
        for (const instancia of instancias) {
            if (instancia.status === 'AQUECIMENTO_INICIAL' &&
                instancia.dataAquecimentoFim &&
                now > instancia.dataAquecimentoFim) {
                await this.prisma.instanciaWhatsapp.update({
                    where: { id: instancia.id },
                    data: { status: 'ATIVA' },
                });
                instancia.status = 'ATIVA';
            }
        }
        return instancias;
    }
};
exports.ListarInstanciasWhatsappUseCase = ListarInstanciasWhatsappUseCase;
exports.ListarInstanciasWhatsappUseCase = ListarInstanciasWhatsappUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService])
], ListarInstanciasWhatsappUseCase);
//# sourceMappingURL=listar-instancias-whatsapp.useCase.js.map