import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// ProjectLists MongoDB Schema
import { MongoDBProjectLists, ProjectListsSchema } from './project-lists.schema';

// ProjectLists MongoDB Repository
import { ProjectListsMongoDBRepository } from './project-lists.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBProjectLists.name, schema: ProjectListsSchema }
    ]),
  ],
  providers: [
    {
      provide: 'ProjectListsRepository',
      useClass: ProjectListsMongoDBRepository,
    },
  ],
  exports: ['ProjectListsRepository'],
})
export class ProjectListsMongoDBModule {}
