import { Module } from '@nestjs/common';
import { PersonalizacaoController } from '../controllers/personalizacao.controller';
import {
  BuscarPersonalizacaoUseCase,
  AtualizarPersonalizacaoUseCase,
} from '../../../application/use-cases/personalizacao';

@Module({
  controllers: [PersonalizacaoController],
  providers: [BuscarPersonalizacaoUseCase, AtualizarPersonalizacaoUseCase],
})
export class PersonalizacaoModule {}
