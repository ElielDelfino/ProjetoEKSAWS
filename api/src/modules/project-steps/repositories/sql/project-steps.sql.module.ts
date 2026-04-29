import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// ProjectSteps Entities
import { ProjectStepsEntity } from './project-steps.entity';
// import { ProjectsEntity } from "../../../projects/repositories/sql/projects.entity";
// import { ProjectModulesEntity } from "../../../project-modules/repositories/sql/project-modules.entity";
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";
// import { CompaniesEntity } from "../../../companies/repositories/sql/companies.entity";

// ProjectSteps SQL Repository
import { ProjectStepsSQLRepository } from './project-steps.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ProjectStepsEntity,
      // ProjectsEntity,
      // ProjectModulesEntity,
      // PeopleEntity,
      // CompaniesEntity

    ]),
  ],
  providers: [
    {
      provide: 'ProjectStepsRepository',
      useClass: ProjectStepsSQLRepository,
    },
  ],
  exports: ['ProjectStepsRepository'],
})
export class ProjectStepsSQLModule {}
