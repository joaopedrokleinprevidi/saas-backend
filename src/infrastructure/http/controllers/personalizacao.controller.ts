import { Controller, Get, Put, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { OrganizacaoId } from '../decorators/organizacao-id.decorator';
import { Roles } from '../decorators/roles.decorator';
import {
  BuscarPersonalizacaoUseCase,
  AtualizarPersonalizacaoUseCase,
} from '../../../application/use-cases/personalizacao';
import { AtualizarPersonalizacaoDto } from '../../../application/dtos/personalizacao.dto';

@ApiTags('Personalização')
@ApiBearerAuth()
@Controller('personalizacao')
export class PersonalizacaoController {
  constructor(
    private readonly buscarPersonalizacaoUseCase: BuscarPersonalizacaoUseCase,
    private readonly atualizarPersonalizacaoUseCase: AtualizarPersonalizacaoUseCase,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Buscar personalização da organização' })
  async buscar(@OrganizacaoId() orgId: string) {
    return this.buscarPersonalizacaoUseCase.execute(orgId);
  }

  @Put()
  @Roles('OWNER')
  @ApiOperation({ summary: 'Atualizar personalização da organização' })
  async atualizar(
    @OrganizacaoId() orgId: string,
    @Body() dto: AtualizarPersonalizacaoDto,
  ) {
    return this.atualizarPersonalizacaoUseCase.execute(orgId, dto);
  }
}
