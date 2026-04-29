import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// AppointmentByAis MongoDB Schema
import { MongoDBAppointmentByAis, AppointmentByAisSchema } from './appointment-by-ais.schema';

// AppointmentByAis MongoDB Repository
import { AppointmentByAisMongoDBRepository } from './appointment-by-ais.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBAppointmentByAis.name, schema: AppointmentByAisSchema }
    ]),
  ],
  providers: [
    {
      provide: 'AppointmentByAisRepository',
      useClass: AppointmentByAisMongoDBRepository,
    },
  ],
  exports: ['AppointmentByAisRepository'],
})
export class AppointmentByAisMongoDBModule {}
