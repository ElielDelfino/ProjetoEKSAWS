import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// PayableReceivableAccounts MongoDB Schema
import { MongoDBPayableReceivableAccounts, PayableReceivableAccountsSchema } from './payable-receivable-accounts.schema';

// PayableReceivableAccounts MongoDB Repository
import { PayableReceivableAccountsMongoDBRepository } from './payable-receivable-accounts.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBPayableReceivableAccounts.name, schema: PayableReceivableAccountsSchema }
    ]),
  ],
  providers: [
    {
      provide: 'PayableReceivableAccountsRepository',
      useClass: PayableReceivableAccountsMongoDBRepository,
    },
  ],
  exports: ['PayableReceivableAccountsRepository'],
})
export class PayableReceivableAccountsMongoDBModule {}
