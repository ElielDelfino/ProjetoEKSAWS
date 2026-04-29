import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// CrmPeople Entities
import { CrmPeopleEntity } from './crm-people.entity';
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";

// CrmPeople SQL Repository
import { CrmPeopleSQLRepository } from './crm-people.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CrmPeopleEntity,
      // PeopleEntity

    ]),
  ],
  providers: [
    {
      provide: 'CrmPeopleRepository',
      useClass: CrmPeopleSQLRepository,
    },
  ],
  exports: ['CrmPeopleRepository'],
})
export class CrmPeopleSQLModule {}
