import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// PriceCotations Entities
import { PriceCotationsEntity } from './price-cotations.entity';
// import { SuppliersEntity } from "../../../suppliers/repositories/sql/suppliers.entity";
// import { ProductsEntity } from "../../../products/repositories/sql/products.entity";

// PriceCotations SQL Repository
import { PriceCotationsSQLRepository } from './price-cotations.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      PriceCotationsEntity,
      // SuppliersEntity,
      // ProductsEntity

    ]),
  ],
  providers: [
    {
      provide: 'PriceCotationsRepository',
      useClass: PriceCotationsSQLRepository,
    },
  ],
  exports: ['PriceCotationsRepository'],
})
export class PriceCotationsSQLModule {}
