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
exports.ReordenarQuadrosDto = exports.AtualizarQuadroKanbanDto = exports.CriarQuadroKanbanDto = exports.AtualizarTagDto = exports.CriarTagDto = exports.ExtrairLeadsGoogleMapsDto = exports.FiltrosLeadDto = exports.AtualizarTagsLeadDto = exports.AtualizarLeadDto = exports.CriarLeadDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
class CriarLeadDto {
    nome;
    email;
    endereco;
    whatsapp;
}
exports.CriarLeadDto = CriarLeadDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Empresa ABC' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CriarLeadDto.prototype, "nome", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'contato@empresa.com' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], CriarLeadDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'Rua das Flores, 123' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CriarLeadDto.prototype, "endereco", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '11999999999' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CriarLeadDto.prototype, "whatsapp", void 0);
class AtualizarLeadDto {
    nome;
    email;
    endereco;
    whatsapp;
}
exports.AtualizarLeadDto = AtualizarLeadDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'Empresa ABC Atualizada' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AtualizarLeadDto.prototype, "nome", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'novoemail@empresa.com' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], AtualizarLeadDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'Nova Rua, 456' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AtualizarLeadDto.prototype, "endereco", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '11988888888' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AtualizarLeadDto.prototype, "whatsapp", void 0);
class AtualizarTagsLeadDto {
    tagIds;
}
exports.AtualizarTagsLeadDto = AtualizarTagsLeadDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [String] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], AtualizarTagsLeadDto.prototype, "tagIds", void 0);
class FiltrosLeadDto {
    dataInicio;
    dataFim;
    tagIds;
    page = 1;
    limit = 20;
}
exports.FiltrosLeadDto = FiltrosLeadDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Date),
    __metadata("design:type", Date)
], FiltrosLeadDto.prototype, "dataInicio", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Date),
    __metadata("design:type", Date)
], FiltrosLeadDto.prototype, "dataFim", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: [String] }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], FiltrosLeadDto.prototype, "tagIds", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: 1 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], FiltrosLeadDto.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: 20 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], FiltrosLeadDto.prototype, "limit", void 0);
class ExtrairLeadsGoogleMapsDto {
    query;
    localizacao;
    maxResults = 20;
}
exports.ExtrairLeadsGoogleMapsDto = ExtrairLeadsGoogleMapsDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'restaurantes' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ExtrairLeadsGoogleMapsDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'São Paulo, SP' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ExtrairLeadsGoogleMapsDto.prototype, "localizacao", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: 20 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], ExtrairLeadsGoogleMapsDto.prototype, "maxResults", void 0);
class CriarTagDto {
    nome;
    cor;
}
exports.CriarTagDto = CriarTagDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Frio' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CriarTagDto.prototype, "nome", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '#3B82F6' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CriarTagDto.prototype, "cor", void 0);
class AtualizarTagDto {
    nome;
    cor;
}
exports.AtualizarTagDto = AtualizarTagDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'Quente' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AtualizarTagDto.prototype, "nome", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '#EF4444' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AtualizarTagDto.prototype, "cor", void 0);
class CriarQuadroKanbanDto {
    tagId;
    titulo;
    order;
}
exports.CriarQuadroKanbanDto = CriarQuadroKanbanDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CriarQuadroKanbanDto.prototype, "tagId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Leads Frios' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CriarQuadroKanbanDto.prototype, "titulo", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 0 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CriarQuadroKanbanDto.prototype, "order", void 0);
class AtualizarQuadroKanbanDto {
    titulo;
}
exports.AtualizarQuadroKanbanDto = AtualizarQuadroKanbanDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'Novo Título' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AtualizarQuadroKanbanDto.prototype, "titulo", void 0);
class ReordenarQuadrosDto {
    quadrosOrdenados;
}
exports.ReordenarQuadrosDto = ReordenarQuadrosDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        type: 'array',
        items: {
            type: 'object',
            properties: { id: { type: 'string' }, order: { type: 'number' } },
        },
    }),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], ReordenarQuadrosDto.prototype, "quadrosOrdenados", void 0);
//# sourceMappingURL=crm.dto.js.map