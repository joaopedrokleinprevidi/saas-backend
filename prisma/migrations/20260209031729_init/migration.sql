-- CreateTable
CREATE TABLE "Usuario" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "senha" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'ATIVO',
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Usuario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Organizacao" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "dominio" TEXT NOT NULL,
    "logo" TEXT,
    "corPrincipal" TEXT NOT NULL DEFAULT '#3B82F6',
    "corSecundaria" TEXT NOT NULL DEFAULT '#10B981',
    "status" TEXT NOT NULL DEFAULT 'ATIVO',
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Organizacao_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Vinculo" (
    "id" TEXT NOT NULL,
    "usuarioId" TEXT NOT NULL,
    "organizacaoId" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'MEMBER',
    "status" TEXT NOT NULL DEFAULT 'ATIVO',
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Vinculo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RefreshToken" (
    "id" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "usuarioId" TEXT NOT NULL,
    "organizacaoId" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RefreshToken_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Lead" (
    "id" TEXT NOT NULL,
    "organizacaoId" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT,
    "endereco" TEXT,
    "whatsapp" TEXT,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Lead_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Tag" (
    "id" TEXT NOT NULL,
    "organizacaoId" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "cor" TEXT NOT NULL DEFAULT '#6B7280',
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Tag_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LeadTag" (
    "leadId" TEXT NOT NULL,
    "tagId" TEXT NOT NULL,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "LeadTag_pkey" PRIMARY KEY ("leadId","tagId")
);

-- CreateTable
CREATE TABLE "QuadroKanban" (
    "id" TEXT NOT NULL,
    "organizacaoId" TEXT NOT NULL,
    "tagId" TEXT NOT NULL,
    "titulo" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "QuadroKanban_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "InstanciaWhatsapp" (
    "id" TEXT NOT NULL,
    "organizacaoId" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "instanceKey" TEXT NOT NULL,
    "qrCode" TEXT,
    "status" TEXT NOT NULL DEFAULT 'DESCONECTADA',
    "limiteDisparosDiarios" INTEGER NOT NULL DEFAULT 50,
    "intervaloMinimoMin" INTEGER NOT NULL DEFAULT 3,
    "intervaloMaximoMin" INTEGER NOT NULL DEFAULT 10,
    "horarioInicioDisparo" TEXT NOT NULL DEFAULT '08:00',
    "horarioFimDisparo" TEXT NOT NULL DEFAULT '18:00',
    "diasSemanaDisparo" TEXT NOT NULL DEFAULT '1,2,3,4,5',
    "dataConexao" TIMESTAMP(3),
    "dataAquecimentoFim" TIMESTAMP(3),
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "InstanciaWhatsapp_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HistoricoMensagem" (
    "id" TEXT NOT NULL,
    "instanciaId" TEXT NOT NULL,
    "numeroDestino" TEXT NOT NULL,
    "mensagem" TEXT NOT NULL,
    "tipoMensagem" TEXT NOT NULL DEFAULT 'text',
    "statusEnvio" TEXT NOT NULL DEFAULT 'pending',
    "enviadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "HistoricoMensagem_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Usuario_email_key" ON "Usuario"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Organizacao_dominio_key" ON "Organizacao"("dominio");

-- CreateIndex
CREATE INDEX "Vinculo_usuarioId_idx" ON "Vinculo"("usuarioId");

-- CreateIndex
CREATE INDEX "Vinculo_organizacaoId_idx" ON "Vinculo"("organizacaoId");

-- CreateIndex
CREATE UNIQUE INDEX "Vinculo_usuarioId_organizacaoId_key" ON "Vinculo"("usuarioId", "organizacaoId");

-- CreateIndex
CREATE UNIQUE INDEX "RefreshToken_token_key" ON "RefreshToken"("token");

-- CreateIndex
CREATE INDEX "RefreshToken_usuarioId_idx" ON "RefreshToken"("usuarioId");

-- CreateIndex
CREATE INDEX "RefreshToken_token_idx" ON "RefreshToken"("token");

-- CreateIndex
CREATE INDEX "Lead_organizacaoId_idx" ON "Lead"("organizacaoId");

-- CreateIndex
CREATE INDEX "Lead_criadoEm_idx" ON "Lead"("criadoEm");

-- CreateIndex
CREATE INDEX "Tag_organizacaoId_idx" ON "Tag"("organizacaoId");

-- CreateIndex
CREATE UNIQUE INDEX "Tag_organizacaoId_nome_key" ON "Tag"("organizacaoId", "nome");

-- CreateIndex
CREATE INDEX "LeadTag_leadId_idx" ON "LeadTag"("leadId");

-- CreateIndex
CREATE INDEX "LeadTag_tagId_idx" ON "LeadTag"("tagId");

-- CreateIndex
CREATE INDEX "QuadroKanban_organizacaoId_order_idx" ON "QuadroKanban"("organizacaoId", "order");

-- CreateIndex
CREATE UNIQUE INDEX "QuadroKanban_organizacaoId_tagId_key" ON "QuadroKanban"("organizacaoId", "tagId");

-- CreateIndex
CREATE UNIQUE INDEX "InstanciaWhatsapp_instanceKey_key" ON "InstanciaWhatsapp"("instanceKey");

-- CreateIndex
CREATE INDEX "InstanciaWhatsapp_organizacaoId_idx" ON "InstanciaWhatsapp"("organizacaoId");

-- CreateIndex
CREATE INDEX "InstanciaWhatsapp_status_idx" ON "InstanciaWhatsapp"("status");

-- CreateIndex
CREATE INDEX "HistoricoMensagem_instanciaId_idx" ON "HistoricoMensagem"("instanciaId");

-- CreateIndex
CREATE INDEX "HistoricoMensagem_enviadoEm_idx" ON "HistoricoMensagem"("enviadoEm");

-- AddForeignKey
ALTER TABLE "Vinculo" ADD CONSTRAINT "Vinculo_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "Usuario"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "Vinculo" ADD CONSTRAINT "Vinculo_organizacaoId_fkey" FOREIGN KEY ("organizacaoId") REFERENCES "Organizacao"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "RefreshToken" ADD CONSTRAINT "RefreshToken_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "Usuario"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Lead" ADD CONSTRAINT "Lead_organizacaoId_fkey" FOREIGN KEY ("organizacaoId") REFERENCES "Organizacao"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "Tag" ADD CONSTRAINT "Tag_organizacaoId_fkey" FOREIGN KEY ("organizacaoId") REFERENCES "Organizacao"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "LeadTag" ADD CONSTRAINT "LeadTag_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES "Lead"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LeadTag" ADD CONSTRAINT "LeadTag_tagId_fkey" FOREIGN KEY ("tagId") REFERENCES "Tag"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "QuadroKanban" ADD CONSTRAINT "QuadroKanban_organizacaoId_fkey" FOREIGN KEY ("organizacaoId") REFERENCES "Organizacao"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "QuadroKanban" ADD CONSTRAINT "QuadroKanban_tagId_fkey" FOREIGN KEY ("tagId") REFERENCES "Tag"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "InstanciaWhatsapp" ADD CONSTRAINT "InstanciaWhatsapp_organizacaoId_fkey" FOREIGN KEY ("organizacaoId") REFERENCES "Organizacao"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "HistoricoMensagem" ADD CONSTRAINT "HistoricoMensagem_instanciaId_fkey" FOREIGN KEY ("instanciaId") REFERENCES "InstanciaWhatsapp"("id") ON DELETE CASCADE ON UPDATE CASCADE;
