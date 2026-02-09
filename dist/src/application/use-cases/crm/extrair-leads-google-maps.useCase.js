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
exports.ExtrairLeadsGoogleMapsUseCase = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const prisma_1 = require("../../../infrastructure/prisma");
let ExtrairLeadsGoogleMapsUseCase = class ExtrairLeadsGoogleMapsUseCase {
    prisma;
    configService;
    constructor(prisma, configService) {
        this.prisma = prisma;
        this.configService = configService;
    }
    async execute(organizacaoId, dto) {
        const { query, localizacao, maxResults = 20 } = dto;
        const apiKey = this.configService.get('SERPAPI_KEY');
        const searchQuery = `${query} em ${localizacao}`;
        const url = new URL('https://serpapi.com/search');
        url.searchParams.append('engine', 'google_maps');
        url.searchParams.append('q', searchQuery);
        url.searchParams.append('type', 'search');
        url.searchParams.append('api_key', apiKey || '');
        url.searchParams.append('num', String(maxResults));
        let results = {};
        try {
            const response = await fetch(url.toString());
            results = await response.json();
        }
        catch (error) {
            console.error('Erro ao chamar SerpAPI:', error);
            return {
                leadsCriados: 0,
                leadsIgnorados: 0,
                erro: 'Falha na comunicação com SerpAPI',
            };
        }
        const places = results.local_results || results.place_results || [];
        let leadsCriados = 0;
        let leadsIgnorados = 0;
        for (const place of places.slice(0, maxResults)) {
            const nome = place.title;
            const endereco = place.address;
            const whatsapp = place.phone?.replace(/\D/g, '');
            if (whatsapp) {
                const existente = await this.prisma.lead.findFirst({
                    where: {
                        organizacaoId,
                        whatsapp,
                    },
                });
                if (existente) {
                    leadsIgnorados++;
                    continue;
                }
            }
            await this.prisma.lead.create({
                data: {
                    organizacaoId,
                    nome,
                    endereco,
                    whatsapp,
                },
            });
            leadsCriados++;
        }
        return { leadsCriados, leadsIgnorados };
    }
};
exports.ExtrairLeadsGoogleMapsUseCase = ExtrairLeadsGoogleMapsUseCase;
exports.ExtrairLeadsGoogleMapsUseCase = ExtrairLeadsGoogleMapsUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService,
        config_1.ConfigService])
], ExtrairLeadsGoogleMapsUseCase);
//# sourceMappingURL=extrair-leads-google-maps.useCase.js.map