import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// Assets MongoDB Schema
import { MongoDBAssets, AssetsSchema } from './assets.schema';

// Assets MongoDB Repository
import { AssetsMongoDBRepository } from './assets.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBAssets.name, schema: AssetsSchema }
    ]),
  ],
  providers: [
    {
      provide: 'AssetsRepository',
      useClass: AssetsMongoDBRepository,
    },
  ],
  exports: ['AssetsRepository'],
})
export class AssetsMongoDBModule {}
