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
exports.IniciarCampanhaDisparoUseCase = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../../../infrastructure/prisma");
const config_1 = require("@nestjs/config");
let IniciarCampanhaDisparoUseCase = class IniciarCampanhaDisparoUseCase {
    prisma;
    configService;
    constructor(prisma, configService) {
        this.prisma = prisma;
        this.configService = configService;
    }
    async execute(organizacaoId, dto) {
        const instancia = await this.prisma.instanciaWhatsapp.findUnique({
            where: { id: dto.instanciaId },
        });
        if (!instancia || instancia.organizacaoId !== organizacaoId) {
            throw new common_1.NotFoundException('Instância não encontrada');
        }
        if (instancia.status !== 'ATIVA') {
            throw new common_1.BadRequestException('Instância não está ativa. Aguarde o período de aquecimento.');
        }
        const now = new Date();
        const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
        if (currentTime < instancia.horarioInicioDisparo ||
            currentTime > instancia.horarioFimDisparo) {
            throw new common_1.BadRequestException(`Fora do horário de disparo (${instancia.horarioInicioDisparo} - ${instancia.horarioFimDisparo})`);
        }
        const diasPermitidos = instancia.diasSemanaDisparo.split(',').map(Number);
        if (!diasPermitidos.includes(now.getDay())) {
            throw new common_1.BadRequestException('Dia não permitido para disparos');
        }
        const leads = await this.prisma.lead.findMany({
            where: {
                id: { in: dto.leadIds },
                organizacaoId,
                whatsapp: { not: null },
            },
        });
        if (leads.length === 0) {
            throw new common_1.BadRequestException('Nenhum lead válido encontrado');
        }
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);
        const disparosHoje = await this.prisma.historicoMensagem.count({
            where: {
                instanciaId: instancia.id,
                enviadoEm: { gte: startOfDay },
            },
        });
        const disponivel = instancia.limiteDisparosDiarios - disparosHoje;
        if (disponivel <= 0) {
            throw new common_1.BadRequestException('Limite diário de disparos atingido');
        }
        const leadsParaEnviar = leads.slice(0, disponivel);
        let disparosAgendados = 0;
        const evolutionUrl = this.configService.get('EVOLUTION_API_URL');
        const evolutionKey = this.configService.get('EVOLUTION_API_KEY');
        for (const lead of leadsParaEnviar) {
            const mensagem = dto.mensagemTemplate
                .replace(/\{\{nome\}\}/g, lead.nome)
                .replace(/\{\{email\}\}/g, lead.email || '')
                .replace(/\{\{whatsapp\}\}/g, lead.whatsapp || '');
            const delayMin = Math.floor(Math.random() *
                (instancia.intervaloMaximoMin - instancia.intervaloMinimoMin + 1) +
                instancia.intervaloMinimoMin);
            await this.prisma.historicoMensagem.create({
                data: {
                    instanciaId: instancia.id,
                    numeroDestino: lead.whatsapp,
                    mensagem,
                    statusEnvio: 'pending',
                },
            });
            try {
                await fetch(`${evolutionUrl}/message/sendText/${instancia.instanceKey}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        apikey: evolutionKey || '',
                    },
                    body: JSON.stringify({
                        number: lead.whatsapp,
                        text: mensagem,
                        delay: delayMin * 60 * 1000,
                    }),
                });
            }
            catch (error) {
                console.error('Erro ao enviar mensagem:', error);
            }
            disparosAgendados++;
        }
        return { disparosAgendados, leadsTotal: leads.length };
    }
};
exports.IniciarCampanhaDisparoUseCase = IniciarCampanhaDisparoUseCase;
exports.IniciarCampanhaDisparoUseCase = IniciarCampanhaDisparoUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService,
        config_1.ConfigService])
], IniciarCampanhaDisparoUseCase);
//# sourceMappingURL=iniciar-campanha-disparo.useCase.js.map