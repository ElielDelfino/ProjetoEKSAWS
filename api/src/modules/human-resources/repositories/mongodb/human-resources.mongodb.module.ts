import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// HumanResources MongoDB Schema
import { MongoDBHumanResources, HumanResourcesSchema } from './human-resources.schema';

// HumanResources MongoDB Repository
import { HumanResourcesMongoDBRepository } from './human-resources.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBHumanResources.name, schema: HumanResourcesSchema }
    ]),
  ],
  providers: [
    {
      provide: 'HumanResourcesRepository',
      useClass: HumanResourcesMongoDBRepository,
    },
  ],
  exports: ['HumanResourcesRepository'],
})
export class HumanResourcesMongoDBModule {}
