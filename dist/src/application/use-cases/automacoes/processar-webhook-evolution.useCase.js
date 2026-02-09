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
exports.ProcessarWebhookEvolutionUseCase = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../../../infrastructure/prisma");
let ProcessarWebhookEvolutionUseCase = class ProcessarWebhookEvolutionUseCase {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async execute(body) {
        const { instance, event, data } = body;
        if (!instance)
            return { received: true };
        const instancia = await this.prisma.instanciaWhatsapp.findUnique({
            where: { instanceKey: instance },
        });
        if (!instancia)
            return { received: true, instanciaNotFound: true };
        switch (event) {
            case 'connection.update':
                if (data?.state === 'open') {
                    const dataAquecimentoFim = new Date();
                    dataAquecimentoFim.setDate(dataAquecimentoFim.getDate() + 2);
                    await this.prisma.instanciaWhatsapp.update({
                        where: { id: instancia.id },
                        data: {
                            status: 'AQUECIMENTO_INICIAL',
                            dataConexao: new Date(),
                            dataAquecimentoFim,
                            qrCode: null,
                        },
                    });
                }
                else if (data?.state === 'close') {
                    await this.prisma.instanciaWhatsapp.update({
                        where: { id: instancia.id },
                        data: { status: 'DESCONECTADA' },
                    });
                }
                break;
            case 'qrcode.updated':
                if (data?.qrcode) {
                    await this.prisma.instanciaWhatsapp.update({
                        where: { id: instancia.id },
                        data: { qrCode: data.qrcode },
                    });
                }
                break;
            case 'messages.upsert':
                break;
        }
        return { received: true, processed: event };
    }
};
exports.ProcessarWebhookEvolutionUseCase = ProcessarWebhookEvolutionUseCase;
exports.ProcessarWebhookEvolutionUseCase = ProcessarWebhookEvolutionUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService])
], ProcessarWebhookEvolutionUseCase);
//# sourceMappingURL=processar-webhook-evolution.useCase.js.map