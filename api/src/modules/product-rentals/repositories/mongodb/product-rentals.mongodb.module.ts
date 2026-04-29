import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// ProductRentals MongoDB Schema
import { MongoDBProductRentals, ProductRentalsSchema } from './product-rentals.schema';

// ProductRentals MongoDB Repository
import { ProductRentalsMongoDBRepository } from './product-rentals.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBProductRentals.name, schema: ProductRentalsSchema }
    ]),
  ],
  providers: [
    {
      provide: 'ProductRentalsRepository',
      useClass: ProductRentalsMongoDBRepository,
    },
  ],
  exports: ['ProductRentalsRepository'],
})
export class ProductRentalsMongoDBModule {}
