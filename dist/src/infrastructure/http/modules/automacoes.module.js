"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AutomacoesModule = void 0;
const common_1 = require("@nestjs/common");
const whatsapp_controller_1 = require("../controllers/whatsapp.controller");
const automacoes_1 = require("../../../application/use-cases/automacoes");
let AutomacoesModule = class AutomacoesModule {
};
exports.AutomacoesModule = AutomacoesModule;
exports.AutomacoesModule = AutomacoesModule = __decorate([
    (0, common_1.Module)({
        controllers: [whatsapp_controller_1.WhatsappController, whatsapp_controller_1.WebhooksController],
        providers: [
            automacoes_1.CriarInstanciaWhatsappUseCase,
            automacoes_1.ListarInstanciasWhatsappUseCase,
            automacoes_1.AtualizarConfiguracoesDisparoUseCase,
            automacoes_1.DeletarInstanciaWhatsappUseCase,
            automacoes_1.IniciarCampanhaDisparoUseCase,
            automacoes_1.ProcessarWebhookEvolutionUseCase,
            automacoes_1.ListarHistoricoMensagensUseCase,
        ],
    })
], AutomacoesModule);
//# sourceMappingURL=automacoes.module.js.map