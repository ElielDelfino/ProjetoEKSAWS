import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// Tasks MongoDB Schema
import { MongoDBTasks, TasksSchema } from './tasks.schema';

// Tasks MongoDB Repository
import { TasksMongoDBRepository } from './tasks.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBTasks.name, schema: TasksSchema }
    ]),
  ],
  providers: [
    {
      provide: 'TasksRepository',
      useClass: TasksMongoDBRepository,
    },
  ],
  exports: ['TasksRepository'],
})
export class TasksMongoDBModule {}
