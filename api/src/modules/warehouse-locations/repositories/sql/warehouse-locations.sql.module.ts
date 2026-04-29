import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// WarehouseLocations Entities
import { WarehouseLocationsEntity } from './warehouse-locations.entity';

// WarehouseLocations SQL Repository
import { WarehouseLocationsSQLRepository } from './warehouse-locations.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      WarehouseLocationsEntity
    ]),
  ],
  providers: [
    {
      provide: 'WarehouseLocationsRepository',
      useClass: WarehouseLocationsSQLRepository,
    },
  ],
  exports: ['WarehouseLocationsRepository'],
})
export class WarehouseLocationsSQLModule {}
