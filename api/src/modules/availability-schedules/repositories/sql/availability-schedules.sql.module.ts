import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// AvailabilitySchedules Entities
import { AvailabilitySchedulesEntity } from './availability-schedules.entity';
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";

// AvailabilitySchedules SQL Repository
import { AvailabilitySchedulesSQLRepository } from './availability-schedules.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AvailabilitySchedulesEntity,
      // PeopleEntity

    ]),
  ],
  providers: [
    {
      provide: 'AvailabilitySchedulesRepository',
      useClass: AvailabilitySchedulesSQLRepository,
    },
  ],
  exports: ['AvailabilitySchedulesRepository'],
})
export class AvailabilitySchedulesSQLModule {}
