import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// Services Entities
import { ServicesEntity } from './services.entity';

// Services SQL Repository
import { ServicesSQLRepository } from './services.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ServicesEntity
    ]),
  ],
  providers: [
    {
      provide: 'ServicesRepository',
      useClass: ServicesSQLRepository,
    },
  ],
  exports: ['ServicesRepository'],
})
export class ServicesSQLModule {}
