import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// JobPositions Entities
import { JobPositionsEntity } from './job-positions.entity';

// JobPositions SQL Repository
import { JobPositionsSQLRepository } from './job-positions.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      JobPositionsEntity
    ]),
  ],
  providers: [
    {
      provide: 'JobPositionsRepository',
      useClass: JobPositionsSQLRepository,
    },
  ],
  exports: ['JobPositionsRepository'],
})
export class JobPositionsSQLModule {}
