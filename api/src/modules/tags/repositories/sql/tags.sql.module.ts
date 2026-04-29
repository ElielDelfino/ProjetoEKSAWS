import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// Tags Entities
import { TagsEntity } from './tags.entity';

// Tags SQL Repository
import { TagsSQLRepository } from './tags.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      TagsEntity
    ]),
  ],
  providers: [
    {
      provide: 'TagsRepository',
      useClass: TagsSQLRepository,
    },
  ],
  exports: ['TagsRepository'],
})
export class TagsSQLModule {}
