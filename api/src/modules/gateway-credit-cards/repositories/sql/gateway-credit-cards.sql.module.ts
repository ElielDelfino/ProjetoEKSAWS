import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// GatewayCreditCards Entities
import { GatewayCreditCardsEntity } from './gateway-credit-cards.entity';

// GatewayCreditCards SQL Repository
import { GatewayCreditCardsSQLRepository } from './gateway-credit-cards.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      GatewayCreditCardsEntity
    ]),
  ],
  providers: [
    {
      provide: 'GatewayCreditCardsRepository',
      useClass: GatewayCreditCardsSQLRepository,
    },
  ],
  exports: ['GatewayCreditCardsRepository'],
})
export class GatewayCreditCardsSQLModule {}
