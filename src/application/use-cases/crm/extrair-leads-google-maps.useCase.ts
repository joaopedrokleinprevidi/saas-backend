import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../../infrastructure/prisma';
import { ExtrairLeadsGoogleMapsDto } from '../../dtos/crm.dto';

interface SerpApiResult {
  place_results?: {
    title: string;
    address?: string;
    phone?: string;
  }[];
  local_results?: {
    title: string;
    address?: string;
    phone?: string;
  }[];
}

@Injectable()
export class ExtrairLeadsGoogleMapsUseCase {
  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  async execute(organizacaoId: string, dto: ExtrairLeadsGoogleMapsDto) {
    const { query, localizacao, maxResults = 20 } = dto;

    // Chamar SerpAPI
    const apiKey = this.configService.get<string>('SERPAPI_KEY');
    const searchQuery = `${query} em ${localizacao}`;

    const url = new URL('https://serpapi.com/search');
    url.searchParams.append('engine', 'google_maps');
    url.searchParams.append('q', searchQuery);
    url.searchParams.append('type', 'search');
    url.searchParams.append('api_key', apiKey || '');
    url.searchParams.append('num', String(maxResults));

    let results: SerpApiResult = {};

    try {
      const response = await fetch(url.toString());
      results = await response.json();
    } catch (error) {
      console.error('Erro ao chamar SerpAPI:', error);
      return {
        leadsCriados: 0,
        leadsIgnorados: 0,
        erro: 'Falha na comunicação com SerpAPI',
      };
    }

    const places = results.local_results || results.place_results || [];
    let leadsCriados = 0;
    let leadsIgnorados = 0;

    for (const place of places.slice(0, maxResults)) {
      const nome = place.title;
      const endereco = place.address;
      const whatsapp = place.phone?.replace(/\D/g, '');

      // Verificar duplicado por whatsapp ou nome+endereço
      if (whatsapp) {
        const existente = await this.prisma.lead.findFirst({
          where: {
            organizacaoId,
            whatsapp,
          },
        });

        if (existente) {
          leadsIgnorados++;
          continue;
        }
      }

      // Criar lead
      await this.prisma.lead.create({
        data: {
          organizacaoId,
          nome,
          endereco,
          whatsapp,
        },
      });

      leadsCriados++;
    }

    return { leadsCriados, leadsIgnorados };
  }
}
