import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// Payrolls Entities
import { PayrollsEntity } from './payrolls.entity';
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";

// Payrolls SQL Repository
import { PayrollsSQLRepository } from './payrolls.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      PayrollsEntity,
      // PeopleEntity

    ]),
  ],
  providers: [
    {
      provide: 'PayrollsRepository',
      useClass: PayrollsSQLRepository,
    },
  ],
  exports: ['PayrollsRepository'],
})
export class PayrollsSQLModule {}
