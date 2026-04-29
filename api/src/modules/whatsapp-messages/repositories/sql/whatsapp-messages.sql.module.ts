import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// WhatsappMessages Entities
import { WhatsappMessagesEntity } from './whatsapp-messages.entity';
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";

// WhatsappMessages SQL Repository
import { WhatsappMessagesSQLRepository } from './whatsapp-messages.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      WhatsappMessagesEntity,
      // PeopleEntity

    ]),
  ],
  providers: [
    {
      provide: 'WhatsappMessagesRepository',
      useClass: WhatsappMessagesSQLRepository,
    },
  ],
  exports: ['WhatsappMessagesRepository'],
})
export class WhatsappMessagesSQLModule {}
