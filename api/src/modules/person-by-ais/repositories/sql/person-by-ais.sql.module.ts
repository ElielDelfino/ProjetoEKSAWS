import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// PersonByAis Entities
import { PersonByAisEntity } from './person-by-ais.entity';

// PersonByAis SQL Repository
import { PersonByAisSQLRepository } from './person-by-ais.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      PersonByAisEntity
    ]),
  ],
  providers: [
    {
      provide: 'PersonByAisRepository',
      useClass: PersonByAisSQLRepository,
    },
  ],
  exports: ['PersonByAisRepository'],
})
export class PersonByAisSQLModule {}
