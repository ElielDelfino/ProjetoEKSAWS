import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// Finances Entities
import { FinancesEntity } from './finances.entity';
// import { PayableReceivableAccountsEntity } from "../../../payable-receivable-accounts/repositories/sql/payable-receivable-accounts.entity";
// import { BankAccountsEntity } from "../../../bank-accounts/repositories/sql/bank-accounts.entity";

// Finances SQL Repository
import { FinancesSQLRepository } from './finances.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      FinancesEntity,
      // PayableReceivableAccountsEntity,
      // BankAccountsEntity

    ]),
  ],
  providers: [
    {
      provide: 'FinancesRepository',
      useClass: FinancesSQLRepository,
    },
  ],
  exports: ['FinancesRepository'],
})
export class FinancesSQLModule {}
