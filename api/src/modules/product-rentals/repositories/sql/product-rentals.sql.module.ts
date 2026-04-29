import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// ProductRentals Entities
import { ProductRentalsEntity } from './product-rentals.entity';
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";
// import { CompaniesEntity } from "../../../companies/repositories/sql/companies.entity";
// import { ProfilesEntity } from "../../../profiles/repositories/sql/profiles.entity";
// import { StockInsEntity } from "../../../stock-ins/repositories/sql/stock-ins.entity";
// import { ProductRentalSettingsEntity } from "../../../product-rental-settings/repositories/sql/product-rental-settings.entity";

// ProductRentals SQL Repository
import { ProductRentalsSQLRepository } from './product-rentals.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ProductRentalsEntity,
      // PeopleEntity,
      // CompaniesEntity,
      // ProfilesEntity,
      // StockInsEntity,
      // ProductRentalSettingsEntity

    ]),
  ],
  providers: [
    {
      provide: 'ProductRentalsRepository',
      useClass: ProductRentalsSQLRepository,
    },
  ],
  exports: ['ProductRentalsRepository'],
})
export class ProductRentalsSQLModule {}
