import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// StockOuts Entities
import { StockOutsEntity } from './stock-outs.entity';
// import { ProductsEntity } from "../../../products/repositories/sql/products.entity";
// import { StockInsEntity } from "../../../stock-ins/repositories/sql/stock-ins.entity";
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";

// StockOuts SQL Repository
import { StockOutsSQLRepository } from './stock-outs.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      StockOutsEntity,
      // ProductsEntity,
      // StockInsEntity,
      // PeopleEntity

    ]),
  ],
  providers: [
    {
      provide: 'StockOutsRepository',
      useClass: StockOutsSQLRepository,
    },
  ],
  exports: ['StockOutsRepository'],
})
export class StockOutsSQLModule {}
