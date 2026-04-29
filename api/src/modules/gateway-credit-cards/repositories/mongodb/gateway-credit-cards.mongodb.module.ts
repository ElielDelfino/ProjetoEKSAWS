import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// GatewayCreditCards MongoDB Schema
import { MongoDBGatewayCreditCards, GatewayCreditCardsSchema } from './gateway-credit-cards.schema';

// GatewayCreditCards MongoDB Repository
import { GatewayCreditCardsMongoDBRepository } from './gateway-credit-cards.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBGatewayCreditCards.name, schema: GatewayCreditCardsSchema }
    ]),
  ],
  providers: [
    {
      provide: 'GatewayCreditCardsRepository',
      useClass: GatewayCreditCardsMongoDBRepository,
    },
  ],
  exports: ['GatewayCreditCardsRepository'],
})
export class GatewayCreditCardsMongoDBModule {}
