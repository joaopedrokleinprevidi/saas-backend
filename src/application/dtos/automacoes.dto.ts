import {
  IsString,
  IsOptional,
  IsInt,
  Min,
  Max,
  Matches,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CriarInstanciaWhatsappDto {
  @ApiProperty({ example: 'Instância 1' })
  @IsString()
  nome: string;
}

export class AtualizarConfiguracoesDisparoDto {
  @ApiPropertyOptional({ example: 50 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  @Max(100)
  limiteDisparosDiarios?: number;

  @ApiPropertyOptional({ example: 3 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  intervaloMinimoMin?: number;

  @ApiPropertyOptional({ example: 10 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  intervaloMaximoMin?: number;

  @ApiPropertyOptional({ example: '08:00' })
  @IsOptional()
  @Matches(/^\d{2}:\d{2}$/, { message: 'Formato inválido. Use HH:MM' })
  horarioInicioDisparo?: string;

  @ApiPropertyOptional({ example: '18:00' })
  @IsOptional()
  @Matches(/^\d{2}:\d{2}$/, { message: 'Formato inválido. Use HH:MM' })
  horarioFimDisparo?: string;

  @ApiPropertyOptional({ example: '1,2,3,4,5' })
  @IsOptional()
  @IsString()
  diasSemanaDisparo?: string;
}

export class IniciarCampanhaDto {
  @ApiProperty()
  @IsString()
  instanciaId: string;

  @ApiProperty({ type: [String] })
  leadIds: string[];

  @ApiProperty({ example: 'Olá {{nome}}, tudo bem?' })
  @IsString()
  mensagemTemplate: string;
}
