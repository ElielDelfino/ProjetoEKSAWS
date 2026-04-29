import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// CrmCompanies Entities
import { CrmCompaniesEntity } from './crm-companies.entity';
// import { CompaniesEntity } from "../../../companies/repositories/sql/companies.entity";

// CrmCompanies SQL Repository
import { CrmCompaniesSQLRepository } from './crm-companies.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CrmCompaniesEntity,
      // CompaniesEntity

    ]),
  ],
  providers: [
    {
      provide: 'CrmCompaniesRepository',
      useClass: CrmCompaniesSQLRepository,
    },
  ],
  exports: ['CrmCompaniesRepository'],
})
export class CrmCompaniesSQLModule {}
