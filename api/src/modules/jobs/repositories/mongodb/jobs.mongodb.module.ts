import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// Jobs MongoDB Schema
import { MongoDBJobs, JobsSchema } from './jobs.schema';

// Jobs MongoDB Repository
import { JobsMongoDBRepository } from './jobs.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBJobs.name, schema: JobsSchema }
    ]),
  ],
  providers: [
    {
      provide: 'JobsRepository',
      useClass: JobsMongoDBRepository,
    },
  ],
  exports: ['JobsRepository'],
})
export class JobsMongoDBModule {}
