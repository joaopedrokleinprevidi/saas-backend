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
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const public_decorator_1 = require("../decorators/public.decorator");
const usuario_atual_decorator_1 = require("../decorators/usuario-atual.decorator");
const organizacao_id_decorator_1 = require("../decorators/organizacao-id.decorator");
const auth_1 = require("../../../application/use-cases/auth");
const auth_dto_1 = require("../../../application/dtos/auth.dto");
let AuthController = class AuthController {
    criarUsuarioUseCase;
    loginUseCase;
    refreshTokenUseCase;
    buscarUsuarioLogadoUseCase;
    logoutUseCase;
    constructor(criarUsuarioUseCase, loginUseCase, refreshTokenUseCase, buscarUsuarioLogadoUseCase, logoutUseCase) {
        this.criarUsuarioUseCase = criarUsuarioUseCase;
        this.loginUseCase = loginUseCase;
        this.refreshTokenUseCase = refreshTokenUseCase;
        this.buscarUsuarioLogadoUseCase = buscarUsuarioLogadoUseCase;
        this.logoutUseCase = logoutUseCase;
    }
    async registrar(dto) {
        const result = await this.criarUsuarioUseCase.execute(dto);
        return {
            message: 'Usuário criado com sucesso',
            ...result,
        };
    }
    async login(dto) {
        return this.loginUseCase.execute(dto);
    }
    async refresh(dto) {
        return this.refreshTokenUseCase.execute(dto);
    }
    async me(userId, organizacaoId) {
        return this.buscarUsuarioLogadoUseCase.execute(userId, organizacaoId);
    }
    async logout(userId, body) {
        await this.logoutUseCase.execute(userId, body.refreshToken);
        return { message: 'Logout realizado com sucesso' };
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)('registrar'),
    (0, swagger_1.ApiOperation)({ summary: 'Registrar novo usuário e organização' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Usuário criado com sucesso' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [auth_dto_1.RegistrarDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "registrar", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)('login'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Realizar login' }),
    (0, swagger_1.ApiResponse)({ status: 200, type: auth_dto_1.AuthResponseDto }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [auth_dto_1.LoginDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)('refresh'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Renovar access token' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [auth_dto_1.RefreshTokenDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "refresh", null);
__decorate([
    (0, common_1.Get)('me'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Obter dados do usuário logado' }),
    (0, swagger_1.ApiResponse)({ status: 200, type: auth_dto_1.MeResponseDto }),
    __param(0, (0, usuario_atual_decorator_1.UsuarioAtual)('sub')),
    __param(1, (0, organizacao_id_decorator_1.OrganizacaoId)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "me", null);
__decorate([
    (0, common_1.Post)('logout'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Realizar logout' }),
    __param(0, (0, usuario_atual_decorator_1.UsuarioAtual)('sub')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "logout", null);
exports.AuthController = AuthController = __decorate([
    (0, swagger_1.ApiTags)('Autenticação'),
    (0, common_1.Controller)('auth'),
    __metadata("design:paramtypes", [auth_1.CriarUsuarioUseCase,
        auth_1.LoginUseCase,
        auth_1.RefreshTokenUseCase,
        auth_1.BuscarUsuarioLogadoUseCase,
        auth_1.LogoutUseCase])
], AuthController);
//# sourceMappingURL=auth.controller.js.map