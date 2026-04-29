import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// CrmPeople MongoDB Schema
import { MongoDBCrmPeople, CrmPeopleSchema } from './crm-people.schema';

// CrmPeople MongoDB Repository
import { CrmPeopleMongoDBRepository } from './crm-people.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBCrmPeople.name, schema: CrmPeopleSchema }
    ]),
  ],
  providers: [
    {
      provide: 'CrmPeopleRepository',
      useClass: CrmPeopleMongoDBRepository,
    },
  ],
  exports: ['CrmPeopleRepository'],
})
export class CrmPeopleMongoDBModule {}
