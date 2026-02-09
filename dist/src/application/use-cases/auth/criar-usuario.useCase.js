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
exports.CriarUsuarioUseCase = void 0;
const common_1 = require("@nestjs/common");
const prisma_1 = require("../../../infrastructure/prisma");
const hash_service_1 = require("../../../infrastructure/auth/hash.service");
let CriarUsuarioUseCase = class CriarUsuarioUseCase {
    prisma;
    hashService;
    constructor(prisma, hashService) {
        this.prisma = prisma;
        this.hashService = hashService;
    }
    async execute(dto) {
        const usuarioExistente = await this.prisma.usuario.findUnique({
            where: { email: dto.email },
        });
        if (usuarioExistente) {
            throw new common_1.ConflictException('Email já está em uso');
        }
        const senhaHash = await this.hashService.hash(dto.senha);
        const result = await this.prisma.$transaction(async (tx) => {
            const usuario = await tx.usuario.create({
                data: {
                    nome: dto.nome,
                    email: dto.email,
                    senha: senhaHash,
                },
            });
            const dominio = dto.email
                .split('@')[0]
                .toLowerCase()
                .replace(/[^a-z0-9]/g, '') + '.localhost';
            const organizacao = await tx.organizacao.create({
                data: {
                    nome: dto.nome,
                    dominio: dominio,
                },
            });
            await tx.vinculo.create({
                data: {
                    usuarioId: usuario.id,
                    organizacaoId: organizacao.id,
                    role: 'OWNER',
                },
            });
            return {
                usuarioId: usuario.id,
                organizacaoId: organizacao.id,
            };
        });
        return result;
    }
};
exports.CriarUsuarioUseCase = CriarUsuarioUseCase;
exports.CriarUsuarioUseCase = CriarUsuarioUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_1.PrismaService,
        hash_service_1.HashService])
], CriarUsuarioUseCase);
//# sourceMappingURL=criar-usuario.useCase.js.map