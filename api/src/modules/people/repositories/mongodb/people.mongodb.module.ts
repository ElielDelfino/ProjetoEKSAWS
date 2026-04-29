import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// People MongoDB Schema
import { MongoDBPeople, PeopleSchema } from './people.schema';

// People MongoDB Repository
import { PeopleMongoDBRepository } from './people.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBPeople.name, schema: PeopleSchema }
    ]),
  ],
  providers: [
    {
      provide: 'PeopleRepository',
      useClass: PeopleMongoDBRepository,
    },
  ],
  exports: ['PeopleRepository'],
})
export class PeopleMongoDBModule {}
