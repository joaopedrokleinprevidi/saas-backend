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
exports.CriarInstanciaWhatsappUseCase = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const prisma_1 = require("../../../infrastructure/prisma");
const uuid_1 = require("uuid");
let CriarInstanciaWhatsappUseCase = class CriarInstanciaWhatsappUseCase {
    prisma;
    configService;
    constructor(prisma, configService) {
        this.prisma = prisma;
        this.configService = configService;
    }
    async execute(organizacaoId, dto) {
        const evolutionUrl = this.configService.get('EVOLUTION_API_URL');
        const evolutionKey = this.configService.get('EVOLUTION_API_KEY');
        const instanceKey = `inst_${(0, uuid_1.v4)().slice(0, 8)}`;
        let qrCode = null;
        try {
            const response = await fetch(`${evolutionUrl}/instance/create`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    apikey: evolutionKey || '',
                },
                body: JSON.stringify({
                    instanceName: instanceKey,
                    qrcode: true,
                }),
            });
            if (response.ok) {
                const data = await response.json();
                qrCode = data.qrcode?.base64 || data.qrcode || null;
            }
        }
        catch (error) {
            console.error('Erro ao criar instância na Evolution API:', error);
        }
        const instancia = await this.prisma.instanciaWhatsapp.create({
            data: {
                organizacaoId,
                nome: dto.nome,
                instanceKey,
                qrCode,
                status: 'DESCONECTADA',
            },
        });
        return instancia;
    }
};
exports.CriarInstanciaWhatsappUseCase = CriarInstanciaWhatsappUseCase;
exports.CriarInstanciaWhatsappUseCase = CriarInstanciaWhatsappUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService,
        config_1.ConfigService])
], CriarInstanciaWhatsappUseCase);
//# sourceMappingURL=criar-instancia-whatsapp.useCase.js.map