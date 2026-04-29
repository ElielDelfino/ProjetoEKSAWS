import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// Payrolls MongoDB Schema
import { MongoDBPayrolls, PayrollsSchema } from './payrolls.schema';

// Payrolls MongoDB Repository
import { PayrollsMongoDBRepository } from './payrolls.mongodb.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MongoDBPayrolls.name, schema: PayrollsSchema }
    ]),
  ],
  providers: [
    {
      provide: 'PayrollsRepository',
      useClass: PayrollsMongoDBRepository,
    },
  ],
  exports: ['PayrollsRepository'],
})
export class PayrollsMongoDBModule {}
