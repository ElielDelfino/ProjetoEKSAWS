import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// Services MongoDB Schema
import { MongoDBServices, ServicesSchema } from './services.schema';

// Services MongoDB Repository
import { ServicesMongoDBRepository } from './services.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBServices.name, schema: ServicesSchema }
    ]),
  ],
  providers: [
    {
      provide: 'ServicesRepository',
      useClass: ServicesMongoDBRepository,
    },
  ],
  exports: ['ServicesRepository'],
})
export class ServicesMongoDBModule {}
