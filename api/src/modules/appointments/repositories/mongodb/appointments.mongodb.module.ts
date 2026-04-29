import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// Appointments MongoDB Schema
import { MongoDBAppointments, AppointmentsSchema } from './appointments.schema';

// Appointments MongoDB Repository
import { AppointmentsMongoDBRepository } from './appointments.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBAppointments.name, schema: AppointmentsSchema }
    ]),
  ],
  providers: [
    {
      provide: 'AppointmentsRepository',
      useClass: AppointmentsMongoDBRepository,
    },
  ],
  exports: ['AppointmentsRepository'],
})
export class AppointmentsMongoDBModule {}
