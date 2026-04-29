import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// ProjectForms Entities
import { ProjectFormsEntity } from './project-forms.entity';

// ProjectForms SQL Repository
import { ProjectFormsSQLRepository } from './project-forms.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ProjectFormsEntity
    ]),
  ],
  providers: [
    {
      provide: 'ProjectFormsRepository',
      useClass: ProjectFormsSQLRepository,
    },
  ],
  exports: ['ProjectFormsRepository'],
})
export class ProjectFormsSQLModule {}
