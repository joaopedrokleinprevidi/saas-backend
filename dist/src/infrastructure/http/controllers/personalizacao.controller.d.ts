import { BuscarPersonalizacaoUseCase, AtualizarPersonalizacaoUseCase } from '../../../application/use-cases/personalizacao';
import { AtualizarPersonalizacaoDto } from '../../../application/dtos/personalizacao.dto';
export declare class PersonalizacaoController {
    private readonly buscarPersonalizacaoUseCase;
    private readonly atualizarPersonalizacaoUseCase;
    constructor(buscarPersonalizacaoUseCase: BuscarPersonalizacaoUseCase, atualizarPersonalizacaoUseCase: AtualizarPersonalizacaoUseCase);
    buscar(orgId: string): Promise<import("../../../application/dtos/personalizacao.dto").PersonalizacaoResponseDto>;
    atualizar(orgId: string, dto: AtualizarPersonalizacaoDto): Promise<import("../../../application/dtos/personalizacao.dto").PersonalizacaoResponseDto>;
}
