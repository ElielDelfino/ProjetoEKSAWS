import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// Products MongoDB Schema
import { MongoDBProducts, ProductsSchema } from './products.schema';

// Products MongoDB Repository
import { ProductsMongoDBRepository } from './products.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBProducts.name, schema: ProductsSchema }
    ]),
  ],
  providers: [
    {
      provide: 'ProductsRepository',
      useClass: ProductsMongoDBRepository,
    },
  ],
  exports: ['ProductsRepository'],
})
export class ProductsMongoDBModule {}
