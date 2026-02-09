import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { OrganizacaoId } from '../decorators/organizacao-id.decorator';
import { Roles } from '../decorators/roles.decorator';
import { Public } from '../decorators/public.decorator';
import {
  CriarInstanciaWhatsappUseCase,
  ListarInstanciasWhatsappUseCase,
  AtualizarConfiguracoesDisparoUseCase,
  DeletarInstanciaWhatsappUseCase,
  IniciarCampanhaDisparoUseCase,
  ProcessarWebhookEvolutionUseCase,
  ListarHistoricoMensagensUseCase,
} from '../../../application/use-cases/automacoes';
import {
  CriarInstanciaWhatsappDto,
  AtualizarConfiguracoesDisparoDto,
  IniciarCampanhaDto,
} from '../../../application/dtos/automacoes.dto';

@ApiTags('Automações - WhatsApp')
@ApiBearerAuth()
@Controller('automacoes/whatsapp')
export class WhatsappController {
  constructor(
    private readonly criarInstanciaUseCase: CriarInstanciaWhatsappUseCase,
    private readonly listarInstanciasUseCase: ListarInstanciasWhatsappUseCase,
    private readonly atualizarConfiguracoesUseCase: AtualizarConfiguracoesDisparoUseCase,
    private readonly deletarInstanciaUseCase: DeletarInstanciaWhatsappUseCase,
    private readonly iniciarCampanhaUseCase: IniciarCampanhaDisparoUseCase,
    private readonly listarHistoricoUseCase: ListarHistoricoMensagensUseCase,
  ) {}

  @Post('instancias')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Criar nova instância WhatsApp' })
  async criarInstancia(
    @OrganizacaoId() orgId: string,
    @Body() dto: CriarInstanciaWhatsappDto,
  ) {
    return this.criarInstanciaUseCase.execute(orgId, dto);
  }

  @Get('instancias')
  @ApiOperation({ summary: 'Listar instâncias WhatsApp' })
  async listarInstancias(@OrganizacaoId() orgId: string) {
    return this.listarInstanciasUseCase.execute(orgId);
  }

  @Put('instancias/:id/config')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Atualizar configurações de disparo' })
  async atualizarConfiguracoes(
    @OrganizacaoId() orgId: string,
    @Param('id') id: string,
    @Body() dto: AtualizarConfiguracoesDisparoDto,
  ) {
    return this.atualizarConfiguracoesUseCase.execute(orgId, id, dto);
  }

  @Delete('instancias/:id')
  @Roles('OWNER')
  @ApiOperation({ summary: 'Deletar instância WhatsApp' })
  async deletarInstancia(
    @OrganizacaoId() orgId: string,
    @Param('id') id: string,
  ) {
    return this.deletarInstanciaUseCase.execute(orgId, id);
  }

  @Post('campanhas')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Iniciar campanha de disparos' })
  async iniciarCampanha(
    @OrganizacaoId() orgId: string,
    @Body() dto: IniciarCampanhaDto,
  ) {
    return this.iniciarCampanhaUseCase.execute(orgId, dto);
  }

  @Get('historico')
  @ApiOperation({ summary: 'Listar histórico de mensagens' })
  async listarHistorico(
    @OrganizacaoId() orgId: string,
    @Query('instanciaId') instanciaId?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return this.listarHistoricoUseCase.execute(orgId, instanciaId, page, limit);
  }
}

@ApiTags('Webhooks')
@Controller('webhooks')
export class WebhooksController {
  constructor(
    private readonly processarWebhookUseCase: ProcessarWebhookEvolutionUseCase,
  ) {}

  @Public()
  @Post('evolution')
  @ApiOperation({ summary: 'Webhook para Evolution API' })
  async evolutionWebhook(@Body() body: any) {
    return this.processarWebhookUseCase.execute(body);
  }
}
