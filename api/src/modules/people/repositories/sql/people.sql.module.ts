import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// People Entities
import { PeopleEntity } from './people.entity';

// People SQL Repository
import { PeopleSQLRepository } from './people.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      PeopleEntity
    ]),
  ],
  providers: [
    {
      provide: 'PeopleRepository',
      useClass: PeopleSQLRepository,
    },
  ],
  exports: ['PeopleRepository'],
})
export class PeopleSQLModule {}
