import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// JobPositions MongoDB Schema
import { MongoDBJobPositions, JobPositionsSchema } from './job-positions.schema';

// JobPositions MongoDB Repository
import { JobPositionsMongoDBRepository } from './job-positions.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBJobPositions.name, schema: JobPositionsSchema }
    ]),
  ],
  providers: [
    {
      provide: 'JobPositionsRepository',
      useClass: JobPositionsMongoDBRepository,
    },
  ],
  exports: ['JobPositionsRepository'],
})
export class JobPositionsMongoDBModule {}
