import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { ScheduleModule } from '@nestjs/schedule';
import { PrismaModule } from './infrastructure/prisma';
import { AuthModule } from './infrastructure/http/modules/auth.module';
import { CrmModule } from './infrastructure/http/modules/crm.module';
import { AutomacoesModule } from './infrastructure/http/modules/automacoes.module';
import { PersonalizacaoModule } from './infrastructure/http/modules/personalizacao.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 100,
      },
    ]),
    ScheduleModule.forRoot(),
    PrismaModule,
    AuthModule,
    CrmModule,
    AutomacoesModule,
    PersonalizacaoModule,
  ],
})
export class AppModule {}
