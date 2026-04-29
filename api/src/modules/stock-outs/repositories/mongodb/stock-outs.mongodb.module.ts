import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// StockOuts MongoDB Schema
import { MongoDBStockOuts, StockOutsSchema } from './stock-outs.schema';

// StockOuts MongoDB Repository
import { StockOutsMongoDBRepository } from './stock-outs.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBStockOuts.name, schema: StockOutsSchema }
    ]),
  ],
  providers: [
    {
      provide: 'StockOutsRepository',
      useClass: StockOutsMongoDBRepository,
    },
  ],
  exports: ['StockOutsRepository'],
})
export class StockOutsMongoDBModule {}
