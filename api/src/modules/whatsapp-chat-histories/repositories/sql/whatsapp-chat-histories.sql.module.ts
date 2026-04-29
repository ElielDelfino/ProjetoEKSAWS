import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// WhatsappChatHistories Entities
import { WhatsappChatHistoriesEntity } from './whatsapp-chat-histories.entity';

// WhatsappChatHistories SQL Repository
import { WhatsappChatHistoriesSQLRepository } from './whatsapp-chat-histories.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      WhatsappChatHistoriesEntity
    ]),
  ],
  providers: [
    {
      provide: 'WhatsappChatHistoriesRepository',
      useClass: WhatsappChatHistoriesSQLRepository,
    },
  ],
  exports: ['WhatsappChatHistoriesRepository'],
})
export class WhatsappChatHistoriesSQLModule {}
