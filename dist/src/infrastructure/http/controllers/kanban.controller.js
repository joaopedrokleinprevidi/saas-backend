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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.KanbanController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const organizacao_id_decorator_1 = require("../decorators/organizacao-id.decorator");
const crm_1 = require("../../../application/use-cases/crm");
const crm_dto_1 = require("../../../application/dtos/crm.dto");
let KanbanController = class KanbanController {
    criarQuadroKanbanUseCase;
    listarQuadrosKanbanUseCase;
    atualizarQuadroKanbanUseCase;
    deletarQuadroKanbanUseCase;
    reordenarQuadrosUseCase;
    constructor(criarQuadroKanbanUseCase, listarQuadrosKanbanUseCase, atualizarQuadroKanbanUseCase, deletarQuadroKanbanUseCase, reordenarQuadrosUseCase) {
        this.criarQuadroKanbanUseCase = criarQuadroKanbanUseCase;
        this.listarQuadrosKanbanUseCase = listarQuadrosKanbanUseCase;
        this.atualizarQuadroKanbanUseCase = atualizarQuadroKanbanUseCase;
        this.deletarQuadroKanbanUseCase = deletarQuadroKanbanUseCase;
        this.reordenarQuadrosUseCase = reordenarQuadrosUseCase;
    }
    async criar(orgId, dto) {
        return this.criarQuadroKanbanUseCase.execute(orgId, dto);
    }
    async listar(orgId) {
        return this.listarQuadrosKanbanUseCase.execute(orgId);
    }
    async atualizar(orgId, id, dto) {
        return this.atualizarQuadroKanbanUseCase.execute(orgId, id, dto);
    }
    async deletar(orgId, id) {
        return this.deletarQuadroKanbanUseCase.execute(orgId, id);
    }
    async reordenar(orgId, dto) {
        return this.reordenarQuadrosUseCase.execute(orgId, dto);
    }
};
exports.KanbanController = KanbanController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Criar novo quadro Kanban' }),
    __param(0, (0, organizacao_id_decorator_1.OrganizacaoId)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, crm_dto_1.CriarQuadroKanbanDto]),
    __metadata("design:returntype", Promise)
], KanbanController.prototype, "criar", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar quadros Kanban com leads' }),
    __param(0, (0, organizacao_id_decorator_1.OrganizacaoId)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], KanbanController.prototype, "listar", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Atualizar quadro Kanban' }),
    __param(0, (0, organizacao_id_decorator_1.OrganizacaoId)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, crm_dto_1.AtualizarQuadroKanbanDto]),
    __metadata("design:returntype", Promise)
], KanbanController.prototype, "atualizar", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Deletar quadro Kanban' }),
    __param(0, (0, organizacao_id_decorator_1.OrganizacaoId)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], KanbanController.prototype, "deletar", null);
__decorate([
    (0, common_1.Patch)('reordenar'),
    (0, swagger_1.ApiOperation)({ summary: 'Reordenar quadros Kanban' }),
    __param(0, (0, organizacao_id_decorator_1.OrganizacaoId)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, crm_dto_1.ReordenarQuadrosDto]),
    __metadata("design:returntype", Promise)
], KanbanController.prototype, "reordenar", null);
exports.KanbanController = KanbanController = __decorate([
    (0, swagger_1.ApiTags)('CRM - Kanban'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)('crm/kanban/quadros'),
    __metadata("design:paramtypes", [crm_1.CriarQuadroKanbanUseCase,
        crm_1.ListarQuadrosKanbanUseCase,
        crm_1.AtualizarQuadroKanbanUseCase,
        crm_1.DeletarQuadroKanbanUseCase,
        crm_1.ReordenarQuadrosUseCase])
], KanbanController);
//# sourceMappingURL=kanban.controller.js.map