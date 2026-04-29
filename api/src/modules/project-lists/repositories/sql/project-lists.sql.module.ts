import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// ProjectLists Entities
import { ProjectListsEntity } from './project-lists.entity';

// ProjectLists SQL Repository
import { ProjectListsSQLRepository } from './project-lists.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ProjectListsEntity
    ]),
  ],
  providers: [
    {
      provide: 'ProjectListsRepository',
      useClass: ProjectListsSQLRepository,
    },
  ],
  exports: ['ProjectListsRepository'],
})
export class ProjectListsSQLModule {}
