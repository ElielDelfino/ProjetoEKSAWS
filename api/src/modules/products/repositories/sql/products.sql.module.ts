import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// Products Entities
import { ProductsEntity } from './products.entity';
// import { NcmSectionsEntity } from "../../../ncm-sections/repositories/sql/ncm-sections.entity";
// import { NcmPositionsEntity } from "../../../ncm-positions/repositories/sql/ncm-positions.entity";
// import { NcmSubpositionsEntity } from "../../../ncm-subpositions/repositories/sql/ncm-subpositions.entity";
// import { NcmItemsEntity } from "../../../ncm-items/repositories/sql/ncm-items.entity";
// import { NcmSubitemsEntity } from "../../../ncm-subitems/repositories/sql/ncm-subitems.entity";
// import { CompaniesEntity } from "../../../companies/repositories/sql/companies.entity";
// import { TagsEntity } from "../../../tags/repositories/sql/tags.entity";
// import { ProductsEntity } from "../../../products/repositories/sql/products.entity";

// Products SQL Repository
import { ProductsSQLRepository } from './products.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ProductsEntity,
      // NcmSectionsEntity,
      // NcmPositionsEntity,
      // NcmSubpositionsEntity,
      // NcmItemsEntity,
      // NcmSubitemsEntity,
      // CompaniesEntity,
      // TagsEntity,
      // ProductsEntity

    ]),
  ],
  providers: [
    {
      provide: 'ProductsRepository',
      useClass: ProductsSQLRepository,
    },
  ],
  exports: ['ProductsRepository'],
})
export class ProductsSQLModule {}
