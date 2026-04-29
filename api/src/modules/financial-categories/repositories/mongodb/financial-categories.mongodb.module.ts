import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// FinancialCategories MongoDB Schema
import { MongoDBFinancialCategories, FinancialCategoriesSchema } from './financial-categories.schema';

// FinancialCategories MongoDB Repository
import { FinancialCategoriesMongoDBRepository } from './financial-categories.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBFinancialCategories.name, schema: FinancialCategoriesSchema }
    ]),
  ],
  providers: [
    {
      provide: 'FinancialCategoriesRepository',
      useClass: FinancialCategoriesMongoDBRepository,
    },
  ],
  exports: ['FinancialCategoriesRepository'],
})
export class FinancialCategoriesMongoDBModule {}
