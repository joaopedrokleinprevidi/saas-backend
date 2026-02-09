import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { AuthController } from '../controllers/auth.controller';
import { HashService, TokenService, AuthGuard, RoleGuard } from '../../auth';
import {
  CriarUsuarioUseCase,
  LoginUseCase,
  RefreshTokenUseCase,
  BuscarUsuarioLogadoUseCase,
  LogoutUseCase,
} from '../../../application/use-cases/auth';

@Module({
  imports: [
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) =>
        ({
          secret: configService.get<string>('JWT_SECRET'),
          signOptions: {
            expiresIn: configService.get<string>('JWT_EXPIRES_IN') || '15m',
          },
        }) as any,
    }),
  ],
  controllers: [AuthController],
  providers: [
    HashService,
    TokenService,
    CriarUsuarioUseCase,
    LoginUseCase,
    RefreshTokenUseCase,
    BuscarUsuarioLogadoUseCase,
    LogoutUseCase,
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RoleGuard,
    },
  ],
  exports: [HashService, TokenService],
})
export class AuthModule {}
