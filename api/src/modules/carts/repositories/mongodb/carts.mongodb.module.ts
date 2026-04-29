import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// Carts MongoDB Schema
import { MongoDBCarts, CartsSchema } from './carts.schema';

// Carts MongoDB Repository
import { CartsMongoDBRepository } from './carts.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBCarts.name, schema: CartsSchema }
    ]),
  ],
  providers: [
    {
      provide: 'CartsRepository',
      useClass: CartsMongoDBRepository,
    },
  ],
  exports: ['CartsRepository'],
})
export class CartsMongoDBModule {}
