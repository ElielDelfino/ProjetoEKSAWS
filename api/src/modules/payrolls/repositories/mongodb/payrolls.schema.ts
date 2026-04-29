import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PayrollsDocument = MongoDBPayrolls & Document;

@Schema({ timestamps: true, collection: 'Payrolls' })
export class MongoDBPayrolls extends Document {
  
  @Prop({ required: true })
  personId: string;
    
  @Prop({ required: true })
  salary: number;
    
  @Prop({ required: true })
  inssDiscount: number;
    
  @Prop({ required: false })
  irDiscount: number;
    
  @Prop({ required: false })
  paymentDiscount: number;
    
  @Prop({ required: true })
  paymentDate: string;
    
  @Prop({ required: false })
  comment: string;
  
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


}

export const PayrollsSchema = SchemaFactory.createForClass(MongoDBPayrolls);

