import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// Projects Entities
import { ProjectsEntity } from './projects.entity';
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";
// import { CompaniesEntity } from "../../../companies/repositories/sql/companies.entity";
// import { ProjectModulesEntity } from "../../../project-modules/repositories/sql/project-modules.entity";

// Projects SQL Repository
import { ProjectsSQLRepository } from './projects.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ProjectsEntity,
      // PeopleEntity,
      // CompaniesEntity,
      // ProjectModulesEntity

    ]),
  ],
  providers: [
    {
      provide: 'ProjectsRepository',
      useClass: ProjectsSQLRepository,
    },
  ],
  exports: ['ProjectsRepository'],
})
export class ProjectsSQLModule {}
