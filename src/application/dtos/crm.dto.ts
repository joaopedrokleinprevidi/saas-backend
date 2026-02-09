import {
  IsString,
  IsOptional,
  IsEmail,
  IsArray,
  IsInt,
  Min,
  Max,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

// =====================
// LEADS
// =====================

export class CriarLeadDto {
  @ApiProperty({ example: 'Empresa ABC' })
  @IsString()
  nome: string;

  @ApiPropertyOptional({ example: 'contato@empresa.com' })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({ example: 'Rua das Flores, 123' })
  @IsOptional()
  @IsString()
  endereco?: string;

  @ApiPropertyOptional({ example: '11999999999' })
  @IsOptional()
  @IsString()
  whatsapp?: string;
}

export class AtualizarLeadDto {
  @ApiPropertyOptional({ example: 'Empresa ABC Atualizada' })
  @IsOptional()
  @IsString()
  nome?: string;

  @ApiPropertyOptional({ example: 'novoemail@empresa.com' })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({ example: 'Nova Rua, 456' })
  @IsOptional()
  @IsString()
  endereco?: string;

  @ApiPropertyOptional({ example: '11988888888' })
  @IsOptional()
  @IsString()
  whatsapp?: string;
}

export class AtualizarTagsLeadDto {
  @ApiProperty({ type: [String] })
  @IsArray()
  @IsString({ each: true })
  tagIds: string[];
}

export class FiltrosLeadDto {
  @ApiPropertyOptional()
  @IsOptional()
  @Type(() => Date)
  dataInicio?: Date;

  @ApiPropertyOptional()
  @IsOptional()
  @Type(() => Date)
  dataFim?: Date;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tagIds?: string[];

  @ApiPropertyOptional({ default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ default: 20 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 20;
}

export class ExtrairLeadsGoogleMapsDto {
  @ApiProperty({ example: 'restaurantes' })
  @IsString()
  query: string;

  @ApiProperty({ example: 'São Paulo, SP' })
  @IsString()
  localizacao: string;

  @ApiPropertyOptional({ default: 20 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  maxResults?: number = 20;
}

// =====================
// TAGS
// =====================

export class CriarTagDto {
  @ApiProperty({ example: 'Frio' })
  @IsString()
  nome: string;

  @ApiPropertyOptional({ example: '#3B82F6' })
  @IsOptional()
  @IsString()
  cor?: string;
}

export class AtualizarTagDto {
  @ApiPropertyOptional({ example: 'Quente' })
  @IsOptional()
  @IsString()
  nome?: string;

  @ApiPropertyOptional({ example: '#EF4444' })
  @IsOptional()
  @IsString()
  cor?: string;
}

// =====================
// KANBAN
// =====================

export class CriarQuadroKanbanDto {
  @ApiProperty()
  @IsString()
  tagId: string;

  @ApiProperty({ example: 'Leads Frios' })
  @IsString()
  titulo: string;

  @ApiPropertyOptional({ example: 0 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  order?: number;
}

export class AtualizarQuadroKanbanDto {
  @ApiPropertyOptional({ example: 'Novo Título' })
  @IsOptional()
  @IsString()
  titulo?: string;
}

export class ReordenarQuadrosDto {
  @ApiProperty({
    type: 'array',
    items: {
      type: 'object',
      properties: { id: { type: 'string' }, order: { type: 'number' } },
    },
  })
  @IsArray()
  quadrosOrdenados: { id: string; order: number }[];
}
