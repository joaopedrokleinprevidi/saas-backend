import { Module } from '@nestjs/common';
import {
  WhatsappController,
  WebhooksController,
} from '../controllers/whatsapp.controller';
import {
  CriarInstanciaWhatsappUseCase,
  ListarInstanciasWhatsappUseCase,
  AtualizarConfiguracoesDisparoUseCase,
  DeletarInstanciaWhatsappUseCase,
  IniciarCampanhaDisparoUseCase,
  ProcessarWebhookEvolutionUseCase,
  ListarHistoricoMensagensUseCase,
} from '../../../application/use-cases/automacoes';

@Module({
  controllers: [WhatsappController, WebhooksController],
  providers: [
    CriarInstanciaWhatsappUseCase,
    ListarInstanciasWhatsappUseCase,
    AtualizarConfiguracoesDisparoUseCase,
    DeletarInstanciaWhatsappUseCase,
    IniciarCampanhaDisparoUseCase,
    ProcessarWebhookEvolutionUseCase,
    ListarHistoricoMensagensUseCase,
  ],
})
export class AutomacoesModule {}
