import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// Skills Entities
import { SkillsEntity } from './skills.entity';

// Skills SQL Repository
import { SkillsSQLRepository } from './skills.sql.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      SkillsEntity
    ]),
  ],
  providers: [
    {
      provide: 'SkillsRepository',
      useClass: SkillsSQLRepository,
    },
  ],
  exports: ['SkillsRepository'],
})
export class SkillsSQLModule {}
