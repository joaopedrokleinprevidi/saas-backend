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
exports.TagsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const organizacao_id_decorator_1 = require("../decorators/organizacao-id.decorator");
const crm_1 = require("../../../application/use-cases/crm");
const crm_dto_1 = require("../../../application/dtos/crm.dto");
let TagsController = class TagsController {
    criarTagUseCase;
    listarTagsUseCase;
    atualizarTagUseCase;
    deletarTagUseCase;
    constructor(criarTagUseCase, listarTagsUseCase, atualizarTagUseCase, deletarTagUseCase) {
        this.criarTagUseCase = criarTagUseCase;
        this.listarTagsUseCase = listarTagsUseCase;
        this.atualizarTagUseCase = atualizarTagUseCase;
        this.deletarTagUseCase = deletarTagUseCase;
    }
    async criar(orgId, dto) {
        return this.criarTagUseCase.execute(orgId, dto);
    }
    async listar(orgId) {
        return this.listarTagsUseCase.execute(orgId);
    }
    async atualizar(orgId, id, dto) {
        return this.atualizarTagUseCase.execute(orgId, id, dto);
    }
    async deletar(orgId, id) {
        return this.deletarTagUseCase.execute(orgId, id);
    }
};
exports.TagsController = TagsController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Criar nova tag' }),
    __param(0, (0, organizacao_id_decorator_1.OrganizacaoId)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, crm_dto_1.CriarTagDto]),
    __metadata("design:returntype", Promise)
], TagsController.prototype, "criar", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar todas as tags' }),
    __param(0, (0, organizacao_id_decorator_1.OrganizacaoId)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TagsController.prototype, "listar", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Atualizar tag' }),
    __param(0, (0, organizacao_id_decorator_1.OrganizacaoId)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, crm_dto_1.AtualizarTagDto]),
    __metadata("design:returntype", Promise)
], TagsController.prototype, "atualizar", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Deletar tag' }),
    __param(0, (0, organizacao_id_decorator_1.OrganizacaoId)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], TagsController.prototype, "deletar", null);
exports.TagsController = TagsController = __decorate([
    (0, swagger_1.ApiTags)('CRM - Tags'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)('crm/tags'),
    __metadata("design:paramtypes", [crm_1.CriarTagUseCase,
        crm_1.ListarTagsUseCase,
        crm_1.AtualizarTagUseCase,
        crm_1.DeletarTagUseCase])
], TagsController);
//# sourceMappingURL=tags.controller.js.map