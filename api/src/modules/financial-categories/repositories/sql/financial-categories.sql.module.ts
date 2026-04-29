import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// FinancialCategories Entities
import { FinancialCategoriesEntity } from './financial-categories.entity';
// import { FinancialCategoriesEntity } from "../../../financial-categories/repositories/sql/financial-categories.entity";

// FinancialCategories SQL Repository
import { FinancialCategoriesSQLRepository } from './financial-categories.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      FinancialCategoriesEntity,
      // FinancialCategoriesEntity

    ]),
  ],
  providers: [
    {
      provide: 'FinancialCategoriesRepository',
      useClass: FinancialCategoriesSQLRepository,
    },
  ],
  exports: ['FinancialCategoriesRepository'],
})
export class FinancialCategoriesSQLModule {}
