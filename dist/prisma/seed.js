"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcryptjs"));
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Iniciando seed...');
    try {
        await prisma.historicoMensagem.deleteMany();
        await prisma.instanciaWhatsapp.deleteMany();
        await prisma.quadroKanban.deleteMany();
        await prisma.leadTag.deleteMany();
        await prisma.lead.deleteMany();
        await prisma.tag.deleteMany();
        await prisma.refreshToken.deleteMany();
        await prisma.vinculo.deleteMany();
        await prisma.usuario.deleteMany();
        await prisma.organizacao.deleteMany();
        console.log('🧹 Dados antigos removidos');
    }
    catch (error) {
        console.log('ℹ️  Nenhum dado anterior para remover (primeira execução)');
    }
    const senhaHash = await bcrypt.hash('senha123', 10);
    const org1 = await prisma.organizacao.create({
        data: {
            nome: 'Empresa Alpha',
            dominio: 'cliente1.localhost',
            corPrincipal: '#3B82F6',
            corSecundaria: '#10B981',
        },
    });
    const usuarios1 = await Promise.all([
        prisma.usuario.create({
            data: {
                nome: 'Carlos Silva',
                email: 'carlos@alpha.com',
                senha: senhaHash,
            },
        }),
        prisma.usuario.create({
            data: {
                nome: 'Ana Santos',
                email: 'ana@alpha.com',
                senha: senhaHash,
            },
        }),
        prisma.usuario.create({
            data: {
                nome: 'Pedro Lima',
                email: 'pedro@alpha.com',
                senha: senhaHash,
            },
        }),
        prisma.usuario.create({
            data: {
                nome: 'Maria Oliveira',
                email: 'maria@alpha.com',
                senha: senhaHash,
            },
        }),
        prisma.usuario.create({
            data: {
                nome: 'João Costa',
                email: 'joao@alpha.com',
                senha: senhaHash,
            },
        }),
    ]);
    await prisma.vinculo.create({
        data: { usuarioId: usuarios1[0].id, organizacaoId: org1.id, role: 'OWNER' },
    });
    await prisma.vinculo.create({
        data: { usuarioId: usuarios1[1].id, organizacaoId: org1.id, role: 'ADMIN' },
    });
    await prisma.vinculo.create({
        data: {
            usuarioId: usuarios1[2].id,
            organizacaoId: org1.id,
            role: 'MEMBER',
        },
    });
    await prisma.vinculo.create({
        data: {
            usuarioId: usuarios1[3].id,
            organizacaoId: org1.id,
            role: 'MEMBER',
        },
    });
    await prisma.vinculo.create({
        data: {
            usuarioId: usuarios1[4].id,
            organizacaoId: org1.id,
            role: 'MEMBER',
        },
    });
    const tags1 = await Promise.all([
        prisma.tag.create({
            data: { organizacaoId: org1.id, nome: 'Frio', cor: '#6B7280' },
        }),
        prisma.tag.create({
            data: { organizacaoId: org1.id, nome: 'Morno', cor: '#F59E0B' },
        }),
        prisma.tag.create({
            data: { organizacaoId: org1.id, nome: 'Quente', cor: '#EF4444' },
        }),
        prisma.tag.create({
            data: { organizacaoId: org1.id, nome: 'Em Reunião', cor: '#8B5CF6' },
        }),
        prisma.tag.create({
            data: { organizacaoId: org1.id, nome: 'Comprou', cor: '#10B981' },
        }),
    ]);
    await prisma.quadroKanban.create({
        data: {
            organizacaoId: org1.id,
            tagId: tags1[0].id,
            titulo: 'Leads Frios',
            order: 0,
        },
    });
    await prisma.quadroKanban.create({
        data: {
            organizacaoId: org1.id,
            tagId: tags1[1].id,
            titulo: 'Leads Mornos',
            order: 1,
        },
    });
    await prisma.quadroKanban.create({
        data: {
            organizacaoId: org1.id,
            tagId: tags1[2].id,
            titulo: 'Leads Quentes',
            order: 2,
        },
    });
    const leadsData1 = [
        {
            nome: 'Restaurante Sabor & Arte',
            email: 'contato@saborarte.com',
            whatsapp: '11999990001',
            endereco: 'Rua Augusta, 123',
        },
        {
            nome: 'Pizzaria Bella Italia',
            email: 'bella@italia.com',
            whatsapp: '11999990002',
            endereco: 'Av. Paulista, 456',
        },
        {
            nome: 'Padaria Pão Quente',
            email: 'pao@quente.com',
            whatsapp: '11999990003',
            endereco: 'Rua das Flores, 789',
        },
        {
            nome: 'Café do Centro',
            email: 'cafe@centro.com',
            whatsapp: '11999990004',
            endereco: 'Praça da Sé, 10',
        },
        {
            nome: 'Hamburgueria Top',
            email: 'top@burger.com',
            whatsapp: '11999990005',
            endereco: 'Rua Oscar Freire, 200',
        },
        {
            nome: 'Sushi Express',
            email: 'sushi@express.com',
            whatsapp: '11999990006',
            endereco: 'Rua Liberdade, 300',
        },
        {
            nome: 'Churrascaria Gaúcha',
            email: 'gaucha@churrasco.com',
            whatsapp: '11999990007',
            endereco: 'Av. Brasil, 500',
        },
        {
            nome: 'Doceria Doce Mel',
            email: 'doce@mel.com',
            whatsapp: '11999990008',
            endereco: 'Rua dos Doces, 50',
        },
        {
            nome: 'Bar do Zé',
            email: 'ze@bar.com',
            whatsapp: '11999990009',
            endereco: 'Rua da Boemia, 77',
        },
        {
            nome: 'Lanchonete 24h',
            email: 'lanche@24h.com',
            whatsapp: '11999990010',
            endereco: 'Av. Noturna, 999',
        },
        {
            nome: 'Sorveteria Gelato',
            email: 'gelato@ice.com',
            whatsapp: '11999990011',
            endereco: 'Rua do Sol, 123',
        },
        {
            nome: 'Empório Gourmet',
            email: 'emporio@gourmet.com',
            whatsapp: '11999990012',
            endereco: 'Rua Nobre, 456',
        },
        {
            nome: 'Cantina Italiana',
            email: 'cantina@italian.com',
            whatsapp: '11999990013',
            endereco: 'Rua Roma, 100',
        },
        {
            nome: 'Taco Bell Express',
            email: 'taco@bell.com',
            whatsapp: '11999990014',
            endereco: 'Av. México, 200',
        },
        {
            nome: 'Açaí Power',
            email: 'acai@power.com',
            whatsapp: '11999990015',
            endereco: 'Rua Fitness, 50',
        },
        {
            nome: 'Bistrô Francês',
            email: 'bistro@france.com',
            whatsapp: '11999990016',
            endereco: 'Rua Paris, 300',
        },
        {
            nome: 'Temakeria Nippon',
            email: 'temaki@nippon.com',
            whatsapp: '11999990017',
            endereco: 'Rua Japão, 400',
        },
        {
            nome: 'Pastelaria do Mercado',
            email: 'pastel@mercado.com',
            whatsapp: '11999990018',
            endereco: 'Mercado Municipal, 10',
        },
        {
            nome: 'Food Truck Gourmet',
            email: 'food@truck.com',
            whatsapp: '11999990019',
            endereco: 'Parque Ibirapuera',
        },
        {
            nome: 'Veggie Delícia',
            email: 'veggie@delicia.com',
            whatsapp: '11999990020',
            endereco: 'Rua Verde, 100',
        },
    ];
    for (let i = 0; i < leadsData1.length; i++) {
        const lead = await prisma.lead.create({
            data: {
                organizacaoId: org1.id,
                ...leadsData1[i],
            },
        });
        const numTags = Math.floor(Math.random() * 3) + 1;
        const shuffledTags = [...tags1]
            .sort(() => Math.random() - 0.5)
            .slice(0, numTags);
        for (const tag of shuffledTags) {
            await prisma.leadTag.create({
                data: { leadId: lead.id, tagId: tag.id },
            });
        }
    }
    const org2 = await prisma.organizacao.create({
        data: {
            nome: 'Empresa Beta',
            dominio: 'cliente2.localhost',
            corPrincipal: '#8B5CF6',
            corSecundaria: '#F59E0B',
        },
    });
    const usuarios2 = await Promise.all([
        prisma.usuario.create({
            data: {
                nome: 'Roberto Alves',
                email: 'roberto@beta.com',
                senha: senhaHash,
            },
        }),
        prisma.usuario.create({
            data: {
                nome: 'Fernanda Souza',
                email: 'fernanda@beta.com',
                senha: senhaHash,
            },
        }),
        prisma.usuario.create({
            data: {
                nome: 'Lucas Pereira',
                email: 'lucas@beta.com',
                senha: senhaHash,
            },
        }),
    ]);
    await prisma.vinculo.create({
        data: { usuarioId: usuarios2[0].id, organizacaoId: org2.id, role: 'OWNER' },
    });
    await prisma.vinculo.create({
        data: { usuarioId: usuarios2[1].id, organizacaoId: org2.id, role: 'ADMIN' },
    });
    await prisma.vinculo.create({
        data: {
            usuarioId: usuarios2[2].id,
            organizacaoId: org2.id,
            role: 'MEMBER',
        },
    });
    const tags2 = await Promise.all([
        prisma.tag.create({
            data: { organizacaoId: org2.id, nome: 'Novo', cor: '#3B82F6' },
        }),
        prisma.tag.create({
            data: { organizacaoId: org2.id, nome: 'Interessado', cor: '#F59E0B' },
        }),
        prisma.tag.create({
            data: { organizacaoId: org2.id, nome: 'Negociação', cor: '#8B5CF6' },
        }),
        prisma.tag.create({
            data: { organizacaoId: org2.id, nome: 'Fechado', cor: '#10B981' },
        }),
    ]);
    await prisma.quadroKanban.create({
        data: {
            organizacaoId: org2.id,
            tagId: tags2[0].id,
            titulo: 'Novos Contatos',
            order: 0,
        },
    });
    await prisma.quadroKanban.create({
        data: {
            organizacaoId: org2.id,
            tagId: tags2[1].id,
            titulo: 'Interessados',
            order: 1,
        },
    });
    const leadsData2 = [
        {
            nome: 'Tech Solutions LTDA',
            email: 'contato@techsolutions.com',
            whatsapp: '21999990001',
            endereco: 'Av. Rio Branco, 100',
        },
        {
            nome: 'Marketing Digital Pro',
            email: 'pro@marketing.com',
            whatsapp: '21999990002',
            endereco: 'Rua Copacabana, 200',
        },
        {
            nome: 'Consultoria Empresarial',
            email: 'consult@empresa.com',
            whatsapp: '21999990003',
            endereco: 'Centro Empresarial, 50',
        },
        {
            nome: 'Agência Criativa',
            email: 'criativa@agencia.com',
            whatsapp: '21999990004',
            endereco: 'Rua Ipanema, 300',
        },
        {
            nome: 'Startup Inovação',
            email: 'inova@startup.com',
            whatsapp: '21999990005',
            endereco: 'Hub Tech, 10',
        },
        {
            nome: 'E-commerce Brasil',
            email: 'brasil@ecommerce.com',
            whatsapp: '21999990006',
            endereco: 'Av. Atlântica, 400',
        },
        {
            nome: 'Fintech Pagamentos',
            email: 'pag@fintech.com',
            whatsapp: '21999990007',
            endereco: 'Rua do Ouro, 500',
        },
        {
            nome: 'Software House',
            email: 'dev@softwarehouse.com',
            whatsapp: '21999990008',
            endereco: 'Tech Park, 600',
        },
        {
            nome: 'Automação Industrial',
            email: 'auto@industrial.com',
            whatsapp: '21999990009',
            endereco: 'Zona Industrial, 700',
        },
        {
            nome: 'Logística Express',
            email: 'express@logistica.com',
            whatsapp: '21999990010',
            endereco: 'Porto, 800',
        },
        {
            nome: 'Educação Online',
            email: 'edu@online.com',
            whatsapp: '21999990011',
            endereco: 'Campus Virtual, 900',
        },
        {
            nome: 'Saúde Digital',
            email: 'digital@saude.com',
            whatsapp: '21999990012',
            endereco: 'Hospital Tech, 1000',
        },
        {
            nome: 'Imobiliária Prime',
            email: 'prime@imob.com',
            whatsapp: '21999990013',
            endereco: 'Av. Beira Mar, 1100',
        },
        {
            nome: 'Seguros Total',
            email: 'total@seguros.com',
            whatsapp: '21999990014',
            endereco: 'Torre Seguros, 1200',
        },
        {
            nome: 'Energia Solar',
            email: 'solar@energia.com',
            whatsapp: '21999990015',
            endereco: 'Parque Solar, 1300',
        },
    ];
    for (let i = 0; i < leadsData2.length; i++) {
        const lead = await prisma.lead.create({
            data: {
                organizacaoId: org2.id,
                ...leadsData2[i],
            },
        });
        const numTags = Math.floor(Math.random() * 2) + 1;
        const shuffledTags = [...tags2]
            .sort(() => Math.random() - 0.5)
            .slice(0, numTags);
        for (const tag of shuffledTags) {
            await prisma.leadTag.create({
                data: { leadId: lead.id, tagId: tag.id },
            });
        }
    }
    console.log('✅ Seed concluído!');
    console.log('');
    console.log('📋 Dados criados:');
    console.log('');
    console.log('🏢 Organização 1 (cliente1.localhost):');
    console.log('   - Email: carlos@alpha.com (OWNER)');
    console.log('   - Email: ana@alpha.com (ADMIN)');
    console.log('   - Senha: senha123');
    console.log('   - Cores: Azul (#3B82F6) / Verde (#10B981)');
    console.log('   - 20 leads, 5 tags, 3 quadros kanban');
    console.log('');
    console.log('🏢 Organização 2 (cliente2.localhost):');
    console.log('   - Email: roberto@beta.com (OWNER)');
    console.log('   - Email: fernanda@beta.com (ADMIN)');
    console.log('   - Senha: senha123');
    console.log('   - Cores: Roxo (#8B5CF6) / Amarelo (#F59E0B)');
    console.log('   - 15 leads, 4 tags, 2 quadros kanban');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map