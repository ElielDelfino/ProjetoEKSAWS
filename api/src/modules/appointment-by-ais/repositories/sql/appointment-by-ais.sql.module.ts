import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// AppointmentByAis Entities
import { AppointmentByAisEntity } from './appointment-by-ais.entity';
// import { AvailabilitySchedulesEntity } from "../../../availability-schedules/repositories/sql/availability-schedules.entity";
// import { PersonByAisEntity } from "../../../person-by-ais/repositories/sql/person-by-ais.entity";

// AppointmentByAis SQL Repository
import { AppointmentByAisSQLRepository } from './appointment-by-ais.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AppointmentByAisEntity,
      // AvailabilitySchedulesEntity,
      // PersonByAisEntity

    ]),
  ],
  providers: [
    {
      provide: 'AppointmentByAisRepository',
      useClass: AppointmentByAisSQLRepository,
    },
  ],
  exports: ['AppointmentByAisRepository'],
})
export class AppointmentByAisSQLModule {}
