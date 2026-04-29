import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// StockIns MongoDB Schema
import { MongoDBStockIns, StockInsSchema } from './stock-ins.schema';

// StockIns MongoDB Repository
import { StockInsMongoDBRepository } from './stock-ins.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBStockIns.name, schema: StockInsSchema }
    ]),
  ],
  providers: [
    {
      provide: 'StockInsRepository',
      useClass: StockInsMongoDBRepository,
    },
  ],
  exports: ['StockInsRepository'],
})
export class StockInsMongoDBModule {}
