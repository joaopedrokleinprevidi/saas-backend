import { Module } from '@nestjs/common';
import { LeadsController } from '../controllers/leads.controller';
import { TagsController } from '../controllers/tags.controller';
import { KanbanController } from '../controllers/kanban.controller';
import {
  CriarLeadUseCase,
  ListarLeadsUseCase,
  BuscarLeadUseCase,
  AtualizarLeadUseCase,
  DeletarLeadUseCase,
  AtualizarTagsLeadUseCase,
  ExtrairLeadsGoogleMapsUseCase,
  CriarTagUseCase,
  ListarTagsUseCase,
  AtualizarTagUseCase,
  DeletarTagUseCase,
  CriarQuadroKanbanUseCase,
  ListarQuadrosKanbanUseCase,
  AtualizarQuadroKanbanUseCase,
  DeletarQuadroKanbanUseCase,
  ReordenarQuadrosUseCase,
} from '../../../application/use-cases/crm';

@Module({
  controllers: [LeadsController, TagsController, KanbanController],
  providers: [
    // Leads
    CriarLeadUseCase,
    ListarLeadsUseCase,
    BuscarLeadUseCase,
    AtualizarLeadUseCase,
    DeletarLeadUseCase,
    AtualizarTagsLeadUseCase,
    ExtrairLeadsGoogleMapsUseCase,
    // Tags
    CriarTagUseCase,
    ListarTagsUseCase,
    AtualizarTagUseCase,
    DeletarTagUseCase,
    // Kanban
    CriarQuadroKanbanUseCase,
    ListarQuadrosKanbanUseCase,
    AtualizarQuadroKanbanUseCase,
    DeletarQuadroKanbanUseCase,
    ReordenarQuadrosUseCase,
  ],
})
export class CrmModule {}
