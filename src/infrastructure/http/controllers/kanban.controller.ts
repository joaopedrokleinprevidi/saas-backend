import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Patch,
  Body,
  Param,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { OrganizacaoId } from '../decorators/organizacao-id.decorator';
import {
  CriarQuadroKanbanUseCase,
  ListarQuadrosKanbanUseCase,
  AtualizarQuadroKanbanUseCase,
  DeletarQuadroKanbanUseCase,
  ReordenarQuadrosUseCase,
} from '../../../application/use-cases/crm';
import {
  CriarQuadroKanbanDto,
  AtualizarQuadroKanbanDto,
  ReordenarQuadrosDto,
} from '../../../application/dtos/crm.dto';

@ApiTags('CRM - Kanban')
@ApiBearerAuth()
@Controller('crm/kanban/quadros')
export class KanbanController {
  constructor(
    private readonly criarQuadroKanbanUseCase: CriarQuadroKanbanUseCase,
    private readonly listarQuadrosKanbanUseCase: ListarQuadrosKanbanUseCase,
    private readonly atualizarQuadroKanbanUseCase: AtualizarQuadroKanbanUseCase,
    private readonly deletarQuadroKanbanUseCase: DeletarQuadroKanbanUseCase,
    private readonly reordenarQuadrosUseCase: ReordenarQuadrosUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Criar novo quadro Kanban' })
  async criar(
    @OrganizacaoId() orgId: string,
    @Body() dto: CriarQuadroKanbanDto,
  ) {
    return this.criarQuadroKanbanUseCase.execute(orgId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar quadros Kanban com leads' })
  async listar(@OrganizacaoId() orgId: string) {
    return this.listarQuadrosKanbanUseCase.execute(orgId);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualizar quadro Kanban' })
  async atualizar(
    @OrganizacaoId() orgId: string,
    @Param('id') id: string,
    @Body() dto: AtualizarQuadroKanbanDto,
  ) {
    return this.atualizarQuadroKanbanUseCase.execute(orgId, id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Deletar quadro Kanban' })
  async deletar(@OrganizacaoId() orgId: string, @Param('id') id: string) {
    return this.deletarQuadroKanbanUseCase.execute(orgId, id);
  }

  @Patch('reordenar')
  @ApiOperation({ summary: 'Reordenar quadros Kanban' })
  async reordenar(
    @OrganizacaoId() orgId: string,
    @Body() dto: ReordenarQuadrosDto,
  ) {
    return this.reordenarQuadrosUseCase.execute(orgId, dto);
  }
}
