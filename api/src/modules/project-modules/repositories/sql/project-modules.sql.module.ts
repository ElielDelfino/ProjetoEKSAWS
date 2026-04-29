import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// ProjectModules Entities
import { ProjectModulesEntity } from './project-modules.entity';

// ProjectModules SQL Repository
import { ProjectModulesSQLRepository } from './project-modules.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ProjectModulesEntity
    ]),
  ],
  providers: [
    {
      provide: 'ProjectModulesRepository',
      useClass: ProjectModulesSQLRepository,
    },
  ],
  exports: ['ProjectModulesRepository'],
})
export class ProjectModulesSQLModule {}
