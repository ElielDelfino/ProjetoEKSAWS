import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// WhatsappGroups MongoDB Schema
import { MongoDBWhatsappGroups, WhatsappGroupsSchema } from './whatsapp-groups.schema';

// WhatsappGroups MongoDB Repository
import { WhatsappGroupsMongoDBRepository } from './whatsapp-groups.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBWhatsappGroups.name, schema: WhatsappGroupsSchema }
    ]),
  ],
  providers: [
    {
      provide: 'WhatsappGroupsRepository',
      useClass: WhatsappGroupsMongoDBRepository,
    },
  ],
  exports: ['WhatsappGroupsRepository'],
})
export class WhatsappGroupsMongoDBModule {}
