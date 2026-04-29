import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PayableReceivableAccountsDocument = MongoDBPayableReceivableAccounts & Document;

@Schema({ timestamps: true, collection: 'PayableReceivableAccounts' })
export class MongoDBPayableReceivableAccounts extends Document {
  
  @Prop({ required: true })
  name: string;
    
  @Prop({ required: true })
  type: string;
    
  @Prop({ required: true })
  status: string;
    
  @Prop({ required: true })
  financialCategoryId: string;
    
  @Prop({ required: true })
  clientSupplierType: string;
    
  @Prop({ required: false })
  personId: string;
    
  @Prop({ required: false })
  companyId: string;
    
  @Prop({ required: true })
  accountAmount: number;
    
  @Prop({ required: true })
  accountDescription: string;
    
  @Prop({ required: true })
  dueDate: string;
    
  @Prop({ required: false })
  isRecurring: string;
    
  @Prop({ required: false })
  comment: string;
  
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


}

export const PayableReceivableAccountsSchema = SchemaFactory.createForClass(MongoDBPayableReceivableAccounts);

