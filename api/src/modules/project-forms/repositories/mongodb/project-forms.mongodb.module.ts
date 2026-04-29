import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// ProjectForms MongoDB Schema
import { MongoDBProjectForms, ProjectFormsSchema } from './project-forms.schema';

// ProjectForms MongoDB Repository
import { ProjectFormsMongoDBRepository } from './project-forms.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBProjectForms.name, schema: ProjectFormsSchema }
    ]),
  ],
  providers: [
    {
      provide: 'ProjectFormsRepository',
      useClass: ProjectFormsMongoDBRepository,
    },
  ],
  exports: ['ProjectFormsRepository'],
})
export class ProjectFormsMongoDBModule {}
