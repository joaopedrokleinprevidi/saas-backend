import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Patch,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { OrganizacaoId } from '../decorators/organizacao-id.decorator';
import { Roles } from '../decorators/roles.decorator';
import {
  CriarLeadUseCase,
  ListarLeadsUseCase,
  BuscarLeadUseCase,
  AtualizarLeadUseCase,
  DeletarLeadUseCase,
  AtualizarTagsLeadUseCase,
  ExtrairLeadsGoogleMapsUseCase,
} from '../../../application/use-cases/crm';
import {
  CriarLeadDto,
  AtualizarLeadDto,
  AtualizarTagsLeadDto,
  FiltrosLeadDto,
  ExtrairLeadsGoogleMapsDto,
} from '../../../application/dtos/crm.dto';

@ApiTags('CRM - Leads')
@ApiBearerAuth()
@Controller('crm/leads')
export class LeadsController {
  constructor(
    private readonly criarLeadUseCase: CriarLeadUseCase,
    private readonly listarLeadsUseCase: ListarLeadsUseCase,
    private readonly buscarLeadUseCase: BuscarLeadUseCase,
    private readonly atualizarLeadUseCase: AtualizarLeadUseCase,
    private readonly deletarLeadUseCase: DeletarLeadUseCase,
    private readonly atualizarTagsLeadUseCase: AtualizarTagsLeadUseCase,
    private readonly extrairLeadsGoogleMapsUseCase: ExtrairLeadsGoogleMapsUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Criar novo lead' })
  async criar(@OrganizacaoId() orgId: string, @Body() dto: CriarLeadDto) {
    return this.criarLeadUseCase.execute(orgId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar leads com filtros' })
  async listar(
    @OrganizacaoId() orgId: string,
    @Query() filtros: FiltrosLeadDto,
  ) {
    return this.listarLeadsUseCase.execute(orgId, filtros);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar lead por ID' })
  async buscar(@OrganizacaoId() orgId: string, @Param('id') id: string) {
    return this.buscarLeadUseCase.execute(orgId, id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualizar lead' })
  async atualizar(
    @OrganizacaoId() orgId: string,
    @Param('id') id: string,
    @Body() dto: AtualizarLeadDto,
  ) {
    return this.atualizarLeadUseCase.execute(orgId, id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Deletar lead' })
  async deletar(@OrganizacaoId() orgId: string, @Param('id') id: string) {
    return this.deletarLeadUseCase.execute(orgId, id);
  }

  @Patch(':id/tags')
  @ApiOperation({ summary: 'Atualizar tags do lead' })
  async atualizarTags(
    @OrganizacaoId() orgId: string,
    @Param('id') id: string,
    @Body() dto: AtualizarTagsLeadDto,
  ) {
    return this.atualizarTagsLeadUseCase.execute(orgId, id, dto.tagIds);
  }

  @Post('extrair-google-maps')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Extrair leads do Google Maps' })
  async extrairGoogleMaps(
    @OrganizacaoId() orgId: string,
    @Body() dto: ExtrairLeadsGoogleMapsDto,
  ) {
    return this.extrairLeadsGoogleMapsUseCase.execute(orgId, dto);
  }
}
