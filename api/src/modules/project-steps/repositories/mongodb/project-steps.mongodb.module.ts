import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// ProjectSteps MongoDB Schema
import { MongoDBProjectSteps, ProjectStepsSchema } from './project-steps.schema';

// ProjectSteps MongoDB Repository
import { ProjectStepsMongoDBRepository } from './project-steps.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBProjectSteps.name, schema: ProjectStepsSchema }
    ]),
  ],
  providers: [
    {
      provide: 'ProjectStepsRepository',
      useClass: ProjectStepsMongoDBRepository,
    },
  ],
  exports: ['ProjectStepsRepository'],
})
export class ProjectStepsMongoDBModule {}
