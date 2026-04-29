import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type StockInsDocument = MongoDBStockIns & Document;

@Schema({ timestamps: true, collection: 'StockIns' })
export class MongoDBStockIns extends Document {
  
  @Prop({ required: true })
  productId: string;
    
  @Prop({ required: false })
  serialNumber: string;
    
  @Prop({ required: false })
  inputQuantity: number;
    
  @Prop({ required: false })
  isPerishable: string;
    
  @Prop({ required: false })
  expirationDate: string;
    
  @Prop({ required: true })
  stockInType: string;
    
  @Prop({ required: false })
  unitCost: number;
    
  @Prop({ required: false })
  warehouseLocation: string;
    
  @Prop({ required: true })
  itemStatus: string;
    
  @Prop({ required: false })
  batchIdentifier: string;
    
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

export const StockInsSchema = SchemaFactory.createForClass(MongoDBStockIns);

