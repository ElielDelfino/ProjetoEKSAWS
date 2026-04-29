import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// AvailabilitySchedules MongoDB Schema
import { MongoDBAvailabilitySchedules, AvailabilitySchedulesSchema } from './availability-schedules.schema';

// AvailabilitySchedules MongoDB Repository
import { AvailabilitySchedulesMongoDBRepository } from './availability-schedules.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBAvailabilitySchedules.name, schema: AvailabilitySchedulesSchema }
    ]),
  ],
  providers: [
    {
      provide: 'AvailabilitySchedulesRepository',
      useClass: AvailabilitySchedulesMongoDBRepository,
    },
  ],
  exports: ['AvailabilitySchedulesRepository'],
})
export class AvailabilitySchedulesMongoDBModule {}
