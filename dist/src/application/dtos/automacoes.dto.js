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
exports.IniciarCampanhaDto = exports.AtualizarConfiguracoesDisparoDto = exports.CriarInstanciaWhatsappDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
class CriarInstanciaWhatsappDto {
    nome;
}
exports.CriarInstanciaWhatsappDto = CriarInstanciaWhatsappDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Instância 1' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CriarInstanciaWhatsappDto.prototype, "nome", void 0);
class AtualizarConfiguracoesDisparoDto {
    limiteDisparosDiarios;
    intervaloMinimoMin;
    intervaloMaximoMin;
    horarioInicioDisparo;
    horarioFimDisparo;
    diasSemanaDisparo;
}
exports.AtualizarConfiguracoesDisparoDto = AtualizarConfiguracoesDisparoDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 50 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], AtualizarConfiguracoesDisparoDto.prototype, "limiteDisparosDiarios", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 3 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], AtualizarConfiguracoesDisparoDto.prototype, "intervaloMinimoMin", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 10 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], AtualizarConfiguracoesDisparoDto.prototype, "intervaloMaximoMin", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '08:00' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^\d{2}:\d{2}$/, { message: 'Formato inválido. Use HH:MM' }),
    __metadata("design:type", String)
], AtualizarConfiguracoesDisparoDto.prototype, "horarioInicioDisparo", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '18:00' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^\d{2}:\d{2}$/, { message: 'Formato inválido. Use HH:MM' }),
    __metadata("design:type", String)
], AtualizarConfiguracoesDisparoDto.prototype, "horarioFimDisparo", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '1,2,3,4,5' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AtualizarConfiguracoesDisparoDto.prototype, "diasSemanaDisparo", void 0);
class IniciarCampanhaDto {
    instanciaId;
    leadIds;
    mensagemTemplate;
}
exports.IniciarCampanhaDto = IniciarCampanhaDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], IniciarCampanhaDto.prototype, "instanciaId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [String] }),
    __metadata("design:type", Array)
], IniciarCampanhaDto.prototype, "leadIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Olá {{nome}}, tudo bem?' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], IniciarCampanhaDto.prototype, "mensagemTemplate", void 0);
//# sourceMappingURL=automacoes.dto.js.map