import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type BankAccountsDocument = MongoDBBankAccounts & Document;

@Schema({ timestamps: true, collection: 'BankAccounts' })
export class MongoDBBankAccounts extends Document {
  
  @Prop({ required: true })
  accountName: string;
    
  @Prop({ required: true })
  bankName: string;
    
  @Prop({ required: true })
  accountType: string;
    
  @Prop({ required: false })
  agency: string;
    
  @Prop({ required: false })
  accountNumber: string;
    
  @Prop({ required: true })
  initialBalance: number;
    
  @Prop({ required: true })
  initialBalanceDate: string;
    
  @Prop({ required: false })
  isActive: string;
  
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


}

export const BankAccountsSchema = SchemaFactory.createForClass(MongoDBBankAccounts);

