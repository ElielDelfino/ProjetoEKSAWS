import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// Skills MongoDB Schema
import { MongoDBSkills, SkillsSchema } from './skills.schema';

// Skills MongoDB Repository
import { SkillsMongoDBRepository } from './skills.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBSkills.name, schema: SkillsSchema }
    ]),
  ],
  providers: [
    {
      provide: 'SkillsRepository',
      useClass: SkillsMongoDBRepository,
    },
  ],
  exports: ['SkillsRepository'],
})
export class SkillsMongoDBModule {}
