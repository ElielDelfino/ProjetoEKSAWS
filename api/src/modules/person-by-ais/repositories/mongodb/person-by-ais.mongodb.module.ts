import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// PersonByAis MongoDB Schema
import { MongoDBPersonByAis, PersonByAisSchema } from './person-by-ais.schema';

// PersonByAis MongoDB Repository
import { PersonByAisMongoDBRepository } from './person-by-ais.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBPersonByAis.name, schema: PersonByAisSchema }
    ]),
  ],
  providers: [
    {
      provide: 'PersonByAisRepository',
      useClass: PersonByAisMongoDBRepository,
    },
  ],
  exports: ['PersonByAisRepository'],
})
export class PersonByAisMongoDBModule {}
