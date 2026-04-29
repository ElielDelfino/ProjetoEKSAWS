import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// BankAccounts Entities
import { BankAccountsEntity } from './bank-accounts.entity';

// BankAccounts SQL Repository
import { BankAccountsSQLRepository } from './bank-accounts.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      BankAccountsEntity
    ]),
  ],
  providers: [
    {
      provide: 'BankAccountsRepository',
      useClass: BankAccountsSQLRepository,
    },
  ],
  exports: ['BankAccountsRepository'],
})
export class BankAccountsSQLModule {}
