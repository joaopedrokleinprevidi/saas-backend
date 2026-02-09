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
exports.WebhooksController = exports.WhatsappController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const organizacao_id_decorator_1 = require("../decorators/organizacao-id.decorator");
const roles_decorator_1 = require("../decorators/roles.decorator");
const public_decorator_1 = require("../decorators/public.decorator");
const automacoes_1 = require("../../../application/use-cases/automacoes");
const automacoes_dto_1 = require("../../../application/dtos/automacoes.dto");
let WhatsappController = class WhatsappController {
    criarInstanciaUseCase;
    listarInstanciasUseCase;
    atualizarConfiguracoesUseCase;
    deletarInstanciaUseCase;
    iniciarCampanhaUseCase;
    listarHistoricoUseCase;
    constructor(criarInstanciaUseCase, listarInstanciasUseCase, atualizarConfiguracoesUseCase, deletarInstanciaUseCase, iniciarCampanhaUseCase, listarHistoricoUseCase) {
        this.criarInstanciaUseCase = criarInstanciaUseCase;
        this.listarInstanciasUseCase = listarInstanciasUseCase;
        this.atualizarConfiguracoesUseCase = atualizarConfiguracoesUseCase;
        this.deletarInstanciaUseCase = deletarInstanciaUseCase;
        this.iniciarCampanhaUseCase = iniciarCampanhaUseCase;
        this.listarHistoricoUseCase = listarHistoricoUseCase;
    }
    async criarInstancia(orgId, dto) {
        return this.criarInstanciaUseCase.execute(orgId, dto);
    }
    async listarInstancias(orgId) {
        return this.listarInstanciasUseCase.execute(orgId);
    }
    async atualizarConfiguracoes(orgId, id, dto) {
        return this.atualizarConfiguracoesUseCase.execute(orgId, id, dto);
    }
    async deletarInstancia(orgId, id) {
        return this.deletarInstanciaUseCase.execute(orgId, id);
    }
    async iniciarCampanha(orgId, dto) {
        return this.iniciarCampanhaUseCase.execute(orgId, dto);
    }
    async listarHistorico(orgId, instanciaId, page, limit) {
        return this.listarHistoricoUseCase.execute(orgId, instanciaId, page, limit);
    }
};
exports.WhatsappController = WhatsappController;
__decorate([
    (0, common_1.Post)('instancias'),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Criar nova instância WhatsApp' }),
    __param(0, (0, organizacao_id_decorator_1.OrganizacaoId)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, automacoes_dto_1.CriarInstanciaWhatsappDto]),
    __metadata("design:returntype", Promise)
], WhatsappController.prototype, "criarInstancia", null);
__decorate([
    (0, common_1.Get)('instancias'),
    (0, swagger_1.ApiOperation)({ summary: 'Listar instâncias WhatsApp' }),
    __param(0, (0, organizacao_id_decorator_1.OrganizacaoId)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], WhatsappController.prototype, "listarInstancias", null);
__decorate([
    (0, common_1.Put)('instancias/:id/config'),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Atualizar configurações de disparo' }),
    __param(0, (0, organizacao_id_decorator_1.OrganizacaoId)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, automacoes_dto_1.AtualizarConfiguracoesDisparoDto]),
    __metadata("design:returntype", Promise)
], WhatsappController.prototype, "atualizarConfiguracoes", null);
__decorate([
    (0, common_1.Delete)('instancias/:id'),
    (0, roles_decorator_1.Roles)('OWNER'),
    (0, swagger_1.ApiOperation)({ summary: 'Deletar instância WhatsApp' }),
    __param(0, (0, organizacao_id_decorator_1.OrganizacaoId)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], WhatsappController.prototype, "deletarInstancia", null);
__decorate([
    (0, common_1.Post)('campanhas'),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Iniciar campanha de disparos' }),
    __param(0, (0, organizacao_id_decorator_1.OrganizacaoId)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, automacoes_dto_1.IniciarCampanhaDto]),
    __metadata("design:returntype", Promise)
], WhatsappController.prototype, "iniciarCampanha", null);
__decorate([
    (0, common_1.Get)('historico'),
    (0, swagger_1.ApiOperation)({ summary: 'Listar histórico de mensagens' }),
    __param(0, (0, organizacao_id_decorator_1.OrganizacaoId)()),
    __param(1, (0, common_1.Query)('instanciaId')),
    __param(2, (0, common_1.Query)('page')),
    __param(3, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Number, Number]),
    __metadata("design:returntype", Promise)
], WhatsappController.prototype, "listarHistorico", null);
exports.WhatsappController = WhatsappController = __decorate([
    (0, swagger_1.ApiTags)('Automações - WhatsApp'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)('automacoes/whatsapp'),
    __metadata("design:paramtypes", [automacoes_1.CriarInstanciaWhatsappUseCase,
        automacoes_1.ListarInstanciasWhatsappUseCase,
        automacoes_1.AtualizarConfiguracoesDisparoUseCase,
        automacoes_1.DeletarInstanciaWhatsappUseCase,
        automacoes_1.IniciarCampanhaDisparoUseCase,
        automacoes_1.ListarHistoricoMensagensUseCase])
], WhatsappController);
let WebhooksController = class WebhooksController {
    processarWebhookUseCase;
    constructor(processarWebhookUseCase) {
        this.processarWebhookUseCase = processarWebhookUseCase;
    }
    async evolutionWebhook(body) {
        return this.processarWebhookUseCase.execute(body);
    }
};
exports.WebhooksController = WebhooksController;
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)('evolution'),
    (0, swagger_1.ApiOperation)({ summary: 'Webhook para Evolution API' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WebhooksController.prototype, "evolutionWebhook", null);
exports.WebhooksController = WebhooksController = __decorate([
    (0, swagger_1.ApiTags)('Webhooks'),
    (0, common_1.Controller)('webhooks'),
    __metadata("design:paramtypes", [automacoes_1.ProcessarWebhookEvolutionUseCase])
], WebhooksController);
//# sourceMappingURL=whatsapp.controller.js.map