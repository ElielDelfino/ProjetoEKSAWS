import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// Finances MongoDB Schema
import { MongoDBFinances, FinancesSchema } from './finances.schema';

// Finances MongoDB Repository
import { FinancesMongoDBRepository } from './finances.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBFinances.name, schema: FinancesSchema }
    ]),
  ],
  providers: [
    {
      provide: 'FinancesRepository',
      useClass: FinancesMongoDBRepository,
    },
  ],
  exports: ['FinancesRepository'],
})
export class FinancesMongoDBModule {}
