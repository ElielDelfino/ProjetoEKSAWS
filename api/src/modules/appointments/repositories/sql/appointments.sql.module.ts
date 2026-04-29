import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// Appointments Entities
import { AppointmentsEntity } from './appointments.entity';
// import { AvailabilitySchedulesEntity } from "../../../availability-schedules/repositories/sql/availability-schedules.entity";
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";
// import { CompaniesEntity } from "../../../companies/repositories/sql/companies.entity";

// Appointments SQL Repository
import { AppointmentsSQLRepository } from './appointments.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AppointmentsEntity,
      // AvailabilitySchedulesEntity,
      // PeopleEntity,
      // CompaniesEntity

    ]),
  ],
  providers: [
    {
      provide: 'AppointmentsRepository',
      useClass: AppointmentsSQLRepository,
    },
  ],
  exports: ['AppointmentsRepository'],
})
export class AppointmentsSQLModule {}
