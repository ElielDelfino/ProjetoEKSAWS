import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// PriceCotations MongoDB Schema
import { MongoDBPriceCotations, PriceCotationsSchema } from './price-cotations.schema';

// PriceCotations MongoDB Repository
import { PriceCotationsMongoDBRepository } from './price-cotations.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBPriceCotations.name, schema: PriceCotationsSchema }
    ]),
  ],
  providers: [
    {
      provide: 'PriceCotationsRepository',
      useClass: PriceCotationsMongoDBRepository,
    },
  ],
  exports: ['PriceCotationsRepository'],
})
export class PriceCotationsMongoDBModule {}
