import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// Assets Entities
import { AssetsEntity } from './assets.entity';
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";
// import { FinancesEntity } from "../../../finances/repositories/sql/finances.entity";

// Assets SQL Repository
import { AssetsSQLRepository } from './assets.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AssetsEntity,
      // PeopleEntity,
      // FinancesEntity

    ]),
  ],
  providers: [
    {
      provide: 'AssetsRepository',
      useClass: AssetsSQLRepository,
    },
  ],
  exports: ['AssetsRepository'],
})
export class AssetsSQLModule {}
