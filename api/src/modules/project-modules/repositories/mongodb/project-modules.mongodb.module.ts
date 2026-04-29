import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// ProjectModules MongoDB Schema
import { MongoDBProjectModules, ProjectModulesSchema } from './project-modules.schema';

// ProjectModules MongoDB Repository
import { ProjectModulesMongoDBRepository } from './project-modules.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBProjectModules.name, schema: ProjectModulesSchema }
    ]),
  ],
  providers: [
    {
      provide: 'ProjectModulesRepository',
      useClass: ProjectModulesMongoDBRepository,
    },
  ],
  exports: ['ProjectModulesRepository'],
})
export class ProjectModulesMongoDBModule {}
