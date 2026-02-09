import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { OrganizacaoId } from '../decorators/organizacao-id.decorator';
import {
  CriarTagUseCase,
  ListarTagsUseCase,
  AtualizarTagUseCase,
  DeletarTagUseCase,
} from '../../../application/use-cases/crm';
import {
  CriarTagDto,
  AtualizarTagDto,
} from '../../../application/dtos/crm.dto';

@ApiTags('CRM - Tags')
@ApiBearerAuth()
@Controller('crm/tags')
export class TagsController {
  constructor(
    private readonly criarTagUseCase: CriarTagUseCase,
    private readonly listarTagsUseCase: ListarTagsUseCase,
    private readonly atualizarTagUseCase: AtualizarTagUseCase,
    private readonly deletarTagUseCase: DeletarTagUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Criar nova tag' })
  async criar(@OrganizacaoId() orgId: string, @Body() dto: CriarTagDto) {
    return this.criarTagUseCase.execute(orgId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas as tags' })
  async listar(@OrganizacaoId() orgId: string) {
    return this.listarTagsUseCase.execute(orgId);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualizar tag' })
  async atualizar(
    @OrganizacaoId() orgId: string,
    @Param('id') id: string,
    @Body() dto: AtualizarTagDto,
  ) {
    return this.atualizarTagUseCase.execute(orgId, id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Deletar tag' })
  async deletar(@OrganizacaoId() orgId: string, @Param('id') id: string) {
    return this.deletarTagUseCase.execute(orgId, id);
  }
}
