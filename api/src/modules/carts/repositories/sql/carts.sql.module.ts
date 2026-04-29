import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// Carts Entities
import { CartsEntity } from './carts.entity';
// import { CustomersEntity } from "../../../customers/repositories/sql/customers.entity";
// import { ProductsEntity } from "../../../products/repositories/sql/products.entity";

// Carts SQL Repository
import { CartsSQLRepository } from './carts.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CartsEntity,
      // CustomersEntity,
      // ProductsEntity

    ]),
  ],
  providers: [
    {
      provide: 'CartsRepository',
      useClass: CartsSQLRepository,
    },
  ],
  exports: ['CartsRepository'],
})
export class CartsSQLModule {}
