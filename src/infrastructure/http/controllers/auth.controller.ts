import {
  Controller,
  Post,
  Get,
  Body,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiResponse,
} from '@nestjs/swagger';
import { Public } from '../decorators/public.decorator';
import { UsuarioAtual } from '../decorators/usuario-atual.decorator';
import { OrganizacaoId } from '../decorators/organizacao-id.decorator';
import { JwtPayload } from '../../auth/token.service';
import {
  CriarUsuarioUseCase,
  LoginUseCase,
  RefreshTokenUseCase,
  BuscarUsuarioLogadoUseCase,
  LogoutUseCase,
} from '../../../application/use-cases/auth';
import {
  RegistrarDto,
  LoginDto,
  RefreshTokenDto,
  AuthResponseDto,
  MeResponseDto,
} from '../../../application/dtos/auth.dto';

@ApiTags('Autenticação')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly criarUsuarioUseCase: CriarUsuarioUseCase,
    private readonly loginUseCase: LoginUseCase,
    private readonly refreshTokenUseCase: RefreshTokenUseCase,
    private readonly buscarUsuarioLogadoUseCase: BuscarUsuarioLogadoUseCase,
    private readonly logoutUseCase: LogoutUseCase,
  ) {}

  @Public()
  @Post('registrar')
  @ApiOperation({ summary: 'Registrar novo usuário e organização' })
  @ApiResponse({ status: 201, description: 'Usuário criado com sucesso' })
  async registrar(@Body() dto: RegistrarDto) {
    const result = await this.criarUsuarioUseCase.execute(dto);
    return {
      message: 'Usuário criado com sucesso',
      ...result,
    };
  }

  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Realizar login' })
  @ApiResponse({ status: 200, type: AuthResponseDto })
  async login(@Body() dto: LoginDto): Promise<AuthResponseDto> {
    return this.loginUseCase.execute(dto);
  }

  @Public()
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Renovar access token' })
  async refresh(@Body() dto: RefreshTokenDto) {
    return this.refreshTokenUseCase.execute(dto);
  }

  @Get('me')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obter dados do usuário logado' })
  @ApiResponse({ status: 200, type: MeResponseDto })
  async me(
    @UsuarioAtual('sub') userId: string,
    @OrganizacaoId() organizacaoId: string,
  ): Promise<MeResponseDto> {
    return this.buscarUsuarioLogadoUseCase.execute(userId, organizacaoId);
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Realizar logout' })
  async logout(
    @UsuarioAtual('sub') userId: string,
    @Body() body: { refreshToken?: string },
  ) {
    await this.logoutUseCase.execute(userId, body.refreshToken);
    return { message: 'Logout realizado com sucesso' };
  }
}
