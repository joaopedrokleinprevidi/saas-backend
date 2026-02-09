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
exports.PersonalizacaoController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const organizacao_id_decorator_1 = require("../decorators/organizacao-id.decorator");
const roles_decorator_1 = require("../decorators/roles.decorator");
const personalizacao_1 = require("../../../application/use-cases/personalizacao");
const personalizacao_dto_1 = require("../../../application/dtos/personalizacao.dto");
let PersonalizacaoController = class PersonalizacaoController {
    buscarPersonalizacaoUseCase;
    atualizarPersonalizacaoUseCase;
    constructor(buscarPersonalizacaoUseCase, atualizarPersonalizacaoUseCase) {
        this.buscarPersonalizacaoUseCase = buscarPersonalizacaoUseCase;
        this.atualizarPersonalizacaoUseCase = atualizarPersonalizacaoUseCase;
    }
    async buscar(orgId) {
        return this.buscarPersonalizacaoUseCase.execute(orgId);
    }
    async atualizar(orgId, dto) {
        return this.atualizarPersonalizacaoUseCase.execute(orgId, dto);
    }
};
exports.PersonalizacaoController = PersonalizacaoController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Buscar personalização da organização' }),
    __param(0, (0, organizacao_id_decorator_1.OrganizacaoId)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PersonalizacaoController.prototype, "buscar", null);
__decorate([
    (0, common_1.Put)(),
    (0, roles_decorator_1.Roles)('OWNER'),
    (0, swagger_1.ApiOperation)({ summary: 'Atualizar personalização da organização' }),
    __param(0, (0, organizacao_id_decorator_1.OrganizacaoId)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, personalizacao_dto_1.AtualizarPersonalizacaoDto]),
    __metadata("design:returntype", Promise)
], PersonalizacaoController.prototype, "atualizar", null);
exports.PersonalizacaoController = PersonalizacaoController = __decorate([
    (0, swagger_1.ApiTags)('Personalização'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)('personalizacao'),
    __metadata("design:paramtypes", [personalizacao_1.BuscarPersonalizacaoUseCase,
        personalizacao_1.AtualizarPersonalizacaoUseCase])
], PersonalizacaoController);
//# sourceMappingURL=personalizacao.controller.js.map