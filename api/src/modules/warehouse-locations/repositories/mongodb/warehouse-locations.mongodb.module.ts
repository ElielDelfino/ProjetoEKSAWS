import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// WarehouseLocations MongoDB Schema
import { MongoDBWarehouseLocations, WarehouseLocationsSchema } from './warehouse-locations.schema';

// WarehouseLocations MongoDB Repository
import { WarehouseLocationsMongoDBRepository } from './warehouse-locations.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBWarehouseLocations.name, schema: WarehouseLocationsSchema }
    ]),
  ],
  providers: [
    {
      provide: 'WarehouseLocationsRepository',
      useClass: WarehouseLocationsMongoDBRepository,
    },
  ],
  exports: ['WarehouseLocationsRepository'],
})
export class WarehouseLocationsMongoDBModule {}
