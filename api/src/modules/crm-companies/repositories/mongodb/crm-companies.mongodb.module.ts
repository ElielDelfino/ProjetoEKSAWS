import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// CrmCompanies MongoDB Schema
import { MongoDBCrmCompanies, CrmCompaniesSchema } from './crm-companies.schema';

// CrmCompanies MongoDB Repository
import { CrmCompaniesMongoDBRepository } from './crm-companies.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBCrmCompanies.name, schema: CrmCompaniesSchema }
    ]),
  ],
  providers: [
    {
      provide: 'CrmCompaniesRepository',
      useClass: CrmCompaniesMongoDBRepository,
    },
  ],
  exports: ['CrmCompaniesRepository'],
})
export class CrmCompaniesMongoDBModule {}
