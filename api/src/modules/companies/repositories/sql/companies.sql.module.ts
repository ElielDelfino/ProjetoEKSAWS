import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// Companies Entities
import { CompaniesEntity } from './companies.entity';
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";

// Companies SQL Repository
import { CompaniesSQLRepository } from './companies.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CompaniesEntity,
      // PeopleEntity

    ]),
  ],
  providers: [
    {
      provide: 'CompaniesRepository',
      useClass: CompaniesSQLRepository,
    },
  ],
  exports: ['CompaniesRepository'],
})
export class CompaniesSQLModule {}
