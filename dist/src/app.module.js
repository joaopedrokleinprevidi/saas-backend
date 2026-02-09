"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const throttler_1 = require("@nestjs/throttler");
const schedule_1 = require("@nestjs/schedule");
const prisma_1 = require("./infrastructure/prisma");
const auth_module_1 = require("./infrastructure/http/modules/auth.module");
const crm_module_1 = require("./infrastructure/http/modules/crm.module");
const automacoes_module_1 = require("./infrastructure/http/modules/automacoes.module");
const personalizacao_module_1 = require("./infrastructure/http/modules/personalizacao.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            throttler_1.ThrottlerModule.forRoot([
                {
                    ttl: 60000,
                    limit: 100,
                },
            ]),
            schedule_1.ScheduleModule.forRoot(),
            prisma_1.PrismaModule,
            auth_module_1.AuthModule,
            crm_module_1.CrmModule,
            automacoes_module_1.AutomacoesModule,
            personalizacao_module_1.PersonalizacaoModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map