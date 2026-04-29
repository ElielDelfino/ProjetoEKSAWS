import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// StockIns Entities
import { StockInsEntity } from './stock-ins.entity';
// import { ProductsEntity } from "../../../products/repositories/sql/products.entity";
// import { WarehouseLocationsEntity } from "../../../warehouse-locations/repositories/sql/warehouse-locations.entity";
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";

// StockIns SQL Repository
import { StockInsSQLRepository } from './stock-ins.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      StockInsEntity,
      // ProductsEntity,
      // WarehouseLocationsEntity,
      // PeopleEntity

    ]),
  ],
  providers: [
    {
      provide: 'StockInsRepository',
      useClass: StockInsSQLRepository,
    },
  ],
  exports: ['StockInsRepository'],
})
export class StockInsSQLModule {}
