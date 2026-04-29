import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// Tags MongoDB Schema
import { MongoDBTags, TagsSchema } from './tags.schema';

// Tags MongoDB Repository
import { TagsMongoDBRepository } from './tags.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBTags.name, schema: TagsSchema }
    ]),
  ],
  providers: [
    {
      provide: 'TagsRepository',
      useClass: TagsMongoDBRepository,
    },
  ],
  exports: ['TagsRepository'],
})
export class TagsMongoDBModule {}
