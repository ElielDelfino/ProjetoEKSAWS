import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PriceCotationsDocument = MongoDBPriceCotations & Document;

@Schema({ timestamps: true, collection: 'PriceCotations' })
export class MongoDBPriceCotations extends Document {
  
  @Prop({ required: true })
  orderDescription: string;
    
  @Prop({ required: true })
  suppliers: string;
    
  @Prop({ required: false })
  supplierId: string[];
      
  @Prop({ required: true })
  orderDate: number;
  
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


    @Prop({ type: [Object], required: false })
  priceCotationsProductCotations?: { productId: string; productQuantity: number; productDiscount?: number }[];
  }

export const PriceCotationsSchema = SchemaFactory.createForClass(MongoDBPriceCotations);

