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
exports.DeletarLeadUseCase = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../../../infrastructure/prisma");
let DeletarLeadUseCase = class DeletarLeadUseCase {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async execute(organizacaoId, leadId) {
        const lead = await this.prisma.lead.findUnique({
            where: { id: leadId },
        });
        if (!lead) {
            throw new common_1.NotFoundException('Lead não encontrado');
        }
        if (lead.organizacaoId !== organizacaoId) {
            throw new common_1.ForbiddenException('Lead não pertence a esta organização');
        }
        await this.prisma.lead.delete({
            where: { id: leadId },
        });
        return { message: 'Lead deletado com sucesso' };
    }
};
exports.DeletarLeadUseCase = DeletarLeadUseCase;
exports.DeletarLeadUseCase = DeletarLeadUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService])
], DeletarLeadUseCase);
//# sourceMappingURL=deletar-lead.useCase.js.map