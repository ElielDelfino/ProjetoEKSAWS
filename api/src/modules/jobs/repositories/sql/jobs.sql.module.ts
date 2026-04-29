import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// Jobs Entities
import { JobsEntity } from './jobs.entity';

// Jobs SQL Repository
import { JobsSQLRepository } from './jobs.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      JobsEntity
    ]),
  ],
  providers: [
    {
      provide: 'JobsRepository',
      useClass: JobsSQLRepository,
    },
  ],
  exports: ['JobsRepository'],
})
export class JobsSQLModule {}
