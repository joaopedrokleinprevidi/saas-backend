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
exports.LeadsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const organizacao_id_decorator_1 = require("../decorators/organizacao-id.decorator");
const roles_decorator_1 = require("../decorators/roles.decorator");
const crm_1 = require("../../../application/use-cases/crm");
const crm_dto_1 = require("../../../application/dtos/crm.dto");
let LeadsController = class LeadsController {
    criarLeadUseCase;
    listarLeadsUseCase;
    buscarLeadUseCase;
    atualizarLeadUseCase;
    deletarLeadUseCase;
    atualizarTagsLeadUseCase;
    extrairLeadsGoogleMapsUseCase;
    constructor(criarLeadUseCase, listarLeadsUseCase, buscarLeadUseCase, atualizarLeadUseCase, deletarLeadUseCase, atualizarTagsLeadUseCase, extrairLeadsGoogleMapsUseCase) {
        this.criarLeadUseCase = criarLeadUseCase;
        this.listarLeadsUseCase = listarLeadsUseCase;
        this.buscarLeadUseCase = buscarLeadUseCase;
        this.atualizarLeadUseCase = atualizarLeadUseCase;
        this.deletarLeadUseCase = deletarLeadUseCase;
        this.atualizarTagsLeadUseCase = atualizarTagsLeadUseCase;
        this.extrairLeadsGoogleMapsUseCase = extrairLeadsGoogleMapsUseCase;
    }
    async criar(orgId, dto) {
        return this.criarLeadUseCase.execute(orgId, dto);
    }
    async listar(orgId, filtros) {
        return this.listarLeadsUseCase.execute(orgId, filtros);
    }
    async buscar(orgId, id) {
        return this.buscarLeadUseCase.execute(orgId, id);
    }
    async atualizar(orgId, id, dto) {
        return this.atualizarLeadUseCase.execute(orgId, id, dto);
    }
    async deletar(orgId, id) {
        return this.deletarLeadUseCase.execute(orgId, id);
    }
    async atualizarTags(orgId, id, dto) {
        return this.atualizarTagsLeadUseCase.execute(orgId, id, dto.tagIds);
    }
    async extrairGoogleMaps(orgId, dto) {
        return this.extrairLeadsGoogleMapsUseCase.execute(orgId, dto);
    }
};
exports.LeadsController = LeadsController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Criar novo lead' }),
    __param(0, (0, organizacao_id_decorator_1.OrganizacaoId)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, crm_dto_1.CriarLeadDto]),
    __metadata("design:returntype", Promise)
], LeadsController.prototype, "criar", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar leads com filtros' }),
    __param(0, (0, organizacao_id_decorator_1.OrganizacaoId)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, crm_dto_1.FiltrosLeadDto]),
    __metadata("design:returntype", Promise)
], LeadsController.prototype, "listar", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Buscar lead por ID' }),
    __param(0, (0, organizacao_id_decorator_1.OrganizacaoId)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], LeadsController.prototype, "buscar", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Atualizar lead' }),
    __param(0, (0, organizacao_id_decorator_1.OrganizacaoId)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, crm_dto_1.AtualizarLeadDto]),
    __metadata("design:returntype", Promise)
], LeadsController.prototype, "atualizar", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Deletar lead' }),
    __param(0, (0, organizacao_id_decorator_1.OrganizacaoId)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], LeadsController.prototype, "deletar", null);
__decorate([
    (0, common_1.Patch)(':id/tags'),
    (0, swagger_1.ApiOperation)({ summary: 'Atualizar tags do lead' }),
    __param(0, (0, organizacao_id_decorator_1.OrganizacaoId)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, crm_dto_1.AtualizarTagsLeadDto]),
    __metadata("design:returntype", Promise)
], LeadsController.prototype, "atualizarTags", null);
__decorate([
    (0, common_1.Post)('extrair-google-maps'),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Extrair leads do Google Maps' }),
    __param(0, (0, organizacao_id_decorator_1.OrganizacaoId)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, crm_dto_1.ExtrairLeadsGoogleMapsDto]),
    __metadata("design:returntype", Promise)
], LeadsController.prototype, "extrairGoogleMaps", null);
exports.LeadsController = LeadsController = __decorate([
    (0, swagger_1.ApiTags)('CRM - Leads'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)('crm/leads'),
    __metadata("design:paramtypes", [crm_1.CriarLeadUseCase,
        crm_1.ListarLeadsUseCase,
        crm_1.BuscarLeadUseCase,
        crm_1.AtualizarLeadUseCase,
        crm_1.DeletarLeadUseCase,
        crm_1.AtualizarTagsLeadUseCase,
        crm_1.ExtrairLeadsGoogleMapsUseCase])
], LeadsController);
//# sourceMappingURL=leads.controller.js.map