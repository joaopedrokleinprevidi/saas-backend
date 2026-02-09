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
exports.AtualizarConfiguracoesDisparoUseCase = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../../../infrastructure/prisma");
let AtualizarConfiguracoesDisparoUseCase = class AtualizarConfiguracoesDisparoUseCase {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async execute(organizacaoId, instanciaId, dto) {
        const instancia = await this.prisma.instanciaWhatsapp.findUnique({
            where: { id: instanciaId },
        });
        if (!instancia) {
            throw new common_1.NotFoundException('Instância não encontrada');
        }
        if (instancia.organizacaoId !== organizacaoId) {
            throw new common_1.ForbiddenException('Instância não pertence a esta organização');
        }
        if (dto.intervaloMinimoMin !== undefined &&
            dto.intervaloMaximoMin !== undefined) {
            if (dto.intervaloMinimoMin > dto.intervaloMaximoMin) {
                throw new common_1.BadRequestException('Intervalo mínimo deve ser menor que o máximo');
            }
        }
        return this.prisma.instanciaWhatsapp.update({
            where: { id: instanciaId },
            data: dto,
        });
    }
};
exports.AtualizarConfiguracoesDisparoUseCase = AtualizarConfiguracoesDisparoUseCase;
exports.AtualizarConfiguracoesDisparoUseCase = AtualizarConfiguracoesDisparoUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService])
], AtualizarConfiguracoesDisparoUseCase);
//# sourceMappingURL=atualizar-configuracoes-disparo.useCase.js.map