import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// PayableReceivableAccounts Entities
import { PayableReceivableAccountsEntity } from './payable-receivable-accounts.entity';
// import { FinancialCategoriesEntity } from "../../../financial-categories/repositories/sql/financial-categories.entity";
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";
// import { CompaniesEntity } from "../../../companies/repositories/sql/companies.entity";

// PayableReceivableAccounts SQL Repository
import { PayableReceivableAccountsSQLRepository } from './payable-receivable-accounts.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      PayableReceivableAccountsEntity,
      // FinancialCategoriesEntity,
      // PeopleEntity,
      // CompaniesEntity

    ]),
  ],
  providers: [
    {
      provide: 'PayableReceivableAccountsRepository',
      useClass: PayableReceivableAccountsSQLRepository,
    },
  ],
  exports: ['PayableReceivableAccountsRepository'],
})
export class PayableReceivableAccountsSQLModule {}
