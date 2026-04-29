import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// Tasks Entities
import { TasksEntity } from './tasks.entity';
// import { ProjectsEntity } from "../../../projects/repositories/sql/projects.entity";
// import { ProfilesEntity } from "../../../profiles/repositories/sql/profiles.entity";

// Tasks SQL Repository
import { TasksSQLRepository } from './tasks.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      TasksEntity,
      // ProjectsEntity,
      // ProfilesEntity

    ]),
  ],
  providers: [
    {
      provide: 'TasksRepository',
      useClass: TasksSQLRepository,
    },
  ],
  exports: ['TasksRepository'],
})
export class TasksSQLModule {}
