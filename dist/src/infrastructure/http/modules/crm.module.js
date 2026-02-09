"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CrmModule = void 0;
const common_1 = require("@nestjs/common");
const leads_controller_1 = require("../controllers/leads.controller");
const tags_controller_1 = require("../controllers/tags.controller");
const kanban_controller_1 = require("../controllers/kanban.controller");
const crm_1 = require("../../../application/use-cases/crm");
let CrmModule = class CrmModule {
};
exports.CrmModule = CrmModule;
exports.CrmModule = CrmModule = __decorate([
    (0, common_1.Module)({
        controllers: [leads_controller_1.LeadsController, tags_controller_1.TagsController, kanban_controller_1.KanbanController],
        providers: [
            crm_1.CriarLeadUseCase,
            crm_1.ListarLeadsUseCase,
            crm_1.BuscarLeadUseCase,
            crm_1.AtualizarLeadUseCase,
            crm_1.DeletarLeadUseCase,
            crm_1.AtualizarTagsLeadUseCase,
            crm_1.ExtrairLeadsGoogleMapsUseCase,
            crm_1.CriarTagUseCase,
            crm_1.ListarTagsUseCase,
            crm_1.AtualizarTagUseCase,
            crm_1.DeletarTagUseCase,
            crm_1.CriarQuadroKanbanUseCase,
            crm_1.ListarQuadrosKanbanUseCase,
            crm_1.AtualizarQuadroKanbanUseCase,
            crm_1.DeletarQuadroKanbanUseCase,
            crm_1.ReordenarQuadrosUseCase,
        ],
    })
], CrmModule);
//# sourceMappingURL=crm.module.js.map