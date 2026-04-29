import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// WhatsappGroups Entities
import { WhatsappGroupsEntity } from './whatsapp-groups.entity';
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";

// WhatsappGroups SQL Repository
import { WhatsappGroupsSQLRepository } from './whatsapp-groups.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      WhatsappGroupsEntity,
      // PeopleEntity

    ]),
  ],
  providers: [
    {
      provide: 'WhatsappGroupsRepository',
      useClass: WhatsappGroupsSQLRepository,
    },
  ],
  exports: ['WhatsappGroupsRepository'],
})
export class WhatsappGroupsSQLModule {}
