import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// WhatsappMessages MongoDB Schema
import { MongoDBWhatsappMessages, WhatsappMessagesSchema } from './whatsapp-messages.schema';

// WhatsappMessages MongoDB Repository
import { WhatsappMessagesMongoDBRepository } from './whatsapp-messages.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBWhatsappMessages.name, schema: WhatsappMessagesSchema }
    ]),
  ],
  providers: [
    {
      provide: 'WhatsappMessagesRepository',
      useClass: WhatsappMessagesMongoDBRepository,
    },
  ],
  exports: ['WhatsappMessagesRepository'],
})
export class WhatsappMessagesMongoDBModule {}
