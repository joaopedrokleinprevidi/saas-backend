import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma';

@Injectable()
export class ProcessarWebhookEvolutionUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(body: any) {
    const { instance, event, data } = body;

    if (!instance) return { received: true };

    // Buscar instância pelo instanceKey
    const instancia = await this.prisma.instanciaWhatsapp.findUnique({
      where: { instanceKey: instance },
    });

    if (!instancia) return { received: true, instanciaNotFound: true };

    // Processar eventos
    switch (event) {
      case 'connection.update':
        if (data?.state === 'open') {
          // WhatsApp conectado
          const dataAquecimentoFim = new Date();
          dataAquecimentoFim.setDate(dataAquecimentoFim.getDate() + 2);

          await this.prisma.instanciaWhatsapp.update({
            where: { id: instancia.id },
            data: {
              status: 'AQUECIMENTO_INICIAL',
              dataConexao: new Date(),
              dataAquecimentoFim,
              qrCode: null,
            },
          });
        } else if (data?.state === 'close') {
          await this.prisma.instanciaWhatsapp.update({
            where: { id: instancia.id },
            data: { status: 'DESCONECTADA' },
          });
        }
        break;

      case 'qrcode.updated':
        if (data?.qrcode) {
          await this.prisma.instanciaWhatsapp.update({
            where: { id: instancia.id },
            data: { qrCode: data.qrcode },
          });
        }
        break;

      case 'messages.upsert':
        // Poderia processar mensagens recebidas aqui
        break;
    }

    return { received: true, processed: event };
  }
}
