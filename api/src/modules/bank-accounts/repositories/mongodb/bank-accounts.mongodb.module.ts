import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// BankAccounts MongoDB Schema
import { MongoDBBankAccounts, BankAccountsSchema } from './bank-accounts.schema';

// BankAccounts MongoDB Repository
import { BankAccountsMongoDBRepository } from './bank-accounts.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBBankAccounts.name, schema: BankAccountsSchema }
    ]),
  ],
  providers: [
    {
      provide: 'BankAccountsRepository',
      useClass: BankAccountsMongoDBRepository,
    },
  ],
  exports: ['BankAccountsRepository'],
})
export class BankAccountsMongoDBModule {}
