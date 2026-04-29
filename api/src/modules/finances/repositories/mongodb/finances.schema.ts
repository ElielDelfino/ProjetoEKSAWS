import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type FinancesDocument = MongoDBFinances & Document;

@Schema({ timestamps: true, collection: 'Finances' })
export class MongoDBFinances extends Document {
  
  @Prop({ required: true })
  financeType: string;
    
  @Prop({ required: true })
  payableReceivableAccountId: string;
    
  @Prop({ required: true })
  bankAccountId: string;
    
  @Prop({ required: true })
  paymentMethod: string;
    
  @Prop({ required: true })
  principalAmount: number;
    
  @Prop({ required: false })
  interestAmount: number;
    
  @Prop({ required: false })
  discountAmount: number;
    
  @Prop({ required: true })
  financeAmount: number;
    
  @Prop({ required: true })
  paymentDate: string;
        
  @Prop({ required: false })
  comment: string;
  
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;

  @Prop({ type: [Object], required: false })
  invoiceFile?: { name: string; url: string }[];
  @Prop({ type: [Object], required: false })
  receiptFile?: { name: string; url: string }[];

}

export const FinancesSchema = SchemaFactory.createForClass(MongoDBFinances);

