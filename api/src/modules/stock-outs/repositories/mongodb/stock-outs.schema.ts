import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type StockOutsDocument = MongoDBStockOuts & Document;

@Schema({ timestamps: true, collection: 'StockOuts' })
export class MongoDBStockOuts extends Document {
  
  @Prop({ required: true })
  productId: string;
    
  @Prop({ required: false })
  serialNumberId: string;
    
  @Prop({ required: false })
  inputQuantity: number;
    
  @Prop({ required: true })
  stockOutType: string;
    
  @Prop({ required: true })
  stockDate: string;
      
  @Prop({ required: true })
  responsibleId: string;
    
  @Prop({ required: false })
  observation: string;
  
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;

  @Prop({ type: [Object], required: false })
  invoiceUrl?: { name: string; url: string }[];

}

export const StockOutsSchema = SchemaFactory.createForClass(MongoDBStockOuts);

