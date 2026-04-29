import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// Companies MongoDB Schema
import { MongoDBCompanies, CompaniesSchema } from './companies.schema';

// Companies MongoDB Repository
import { CompaniesMongoDBRepository } from './companies.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBCompanies.name, schema: CompaniesSchema }
    ]),
  ],
  providers: [
    {
      provide: 'CompaniesRepository',
      useClass: CompaniesMongoDBRepository,
    },
  ],
  exports: ['CompaniesRepository'],
})
export class CompaniesMongoDBModule {}
