import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// HumanResources Entities
import { HumanResourcesEntity } from './human-resources.entity';
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";
// import { JobsEntity } from "../../../jobs/repositories/sql/jobs.entity";
// import { JobsPositionsEntity } from "../../../jobs-positions/repositories/sql/jobs-positions.entity";
// import { SkillsEntity } from "../../../skills/repositories/sql/skills.entity";

// HumanResources SQL Repository
import { HumanResourcesSQLRepository } from './human-resources.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      HumanResourcesEntity,
      // PeopleEntity,
      // JobsEntity,
      // JobsPositionsEntity,
      // SkillsEntity

    ]),
  ],
  providers: [
    {
      provide: 'HumanResourcesRepository',
      useClass: HumanResourcesSQLRepository,
    },
  ],
  exports: ['HumanResourcesRepository'],
})
export class HumanResourcesSQLModule {}
