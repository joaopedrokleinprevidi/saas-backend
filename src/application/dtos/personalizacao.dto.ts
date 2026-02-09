import { IsString, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class AtualizarPersonalizacaoDto {
  @ApiPropertyOptional({ example: 'Minha Empresa' })
  @IsOptional()
  @IsString()
  nome?: string;

  @ApiPropertyOptional({ description: 'URL ou base64 da logo' })
  @IsOptional()
  @IsString()
  logo?: string;

  @ApiPropertyOptional({ example: '#3B82F6' })
  @IsOptional()
  @IsString()
  corPrincipal?: string;

  @ApiPropertyOptional({ example: '#10B981' })
  @IsOptional()
  @IsString()
  corSecundaria?: string;
}

export class PersonalizacaoResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  nome: string;

  @ApiProperty()
  dominio: string;

  @ApiPropertyOptional()
  logo: string | null;

  @ApiProperty()
  corPrincipal: string;

  @ApiProperty()
  corSecundaria: string;
}
