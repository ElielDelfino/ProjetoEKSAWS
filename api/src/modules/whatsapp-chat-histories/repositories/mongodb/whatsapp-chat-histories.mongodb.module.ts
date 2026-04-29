import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// WhatsappChatHistories MongoDB Schema
import { MongoDBWhatsappChatHistories, WhatsappChatHistoriesSchema } from './whatsapp-chat-histories.schema';

// WhatsappChatHistories MongoDB Repository
import { WhatsappChatHistoriesMongoDBRepository } from './whatsapp-chat-histories.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBWhatsappChatHistories.name, schema: WhatsappChatHistoriesSchema }
    ]),
  ],
  providers: [
    {
      provide: 'WhatsappChatHistoriesRepository',
      useClass: WhatsappChatHistoriesMongoDBRepository,
    },
  ],
  exports: ['WhatsappChatHistoriesRepository'],
})
export class WhatsappChatHistoriesMongoDBModule {}
