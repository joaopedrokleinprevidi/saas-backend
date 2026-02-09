"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthModule = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const auth_controller_1 = require("../controllers/auth.controller");
const auth_1 = require("../../auth");
const auth_2 = require("../../../application/use-cases/auth");
let AuthModule = class AuthModule {
};
exports.AuthModule = AuthModule;
exports.AuthModule = AuthModule = __decorate([
    (0, common_1.Module)({
        imports: [
            jwt_1.JwtModule.registerAsync({
                inject: [config_1.ConfigService],
                useFactory: (configService) => ({
                    secret: configService.get('JWT_SECRET'),
                    signOptions: {
                        expiresIn: configService.get('JWT_EXPIRES_IN') || '15m',
                    },
                }),
            }),
        ],
        controllers: [auth_controller_1.AuthController],
        providers: [
            auth_1.HashService,
            auth_1.TokenService,
            auth_2.CriarUsuarioUseCase,
            auth_2.LoginUseCase,
            auth_2.RefreshTokenUseCase,
            auth_2.BuscarUsuarioLogadoUseCase,
            auth_2.LogoutUseCase,
            {
                provide: core_1.APP_GUARD,
                useClass: auth_1.AuthGuard,
            },
            {
                provide: core_1.APP_GUARD,
                useClass: auth_1.RoleGuard,
            },
        ],
        exports: [auth_1.HashService, auth_1.TokenService],
    })
], AuthModule);
//# sourceMappingURL=auth.module.js.map