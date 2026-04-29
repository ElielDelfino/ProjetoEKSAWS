import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// Projects MongoDB Schema
import { MongoDBProjects, ProjectsSchema } from './projects.schema';

// Projects MongoDB Repository
import { ProjectsMongoDBRepository } from './projects.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBProjects.name, schema: ProjectsSchema }
    ]),
  ],
  providers: [
    {
      provide: 'ProjectsRepository',
      useClass: ProjectsMongoDBRepository,
    },
  ],
  exports: ['ProjectsRepository'],
})
export class ProjectsMongoDBModule {}
