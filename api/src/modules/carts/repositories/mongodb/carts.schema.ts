import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type CartsDocument = MongoDBCarts & Document;

@Schema({ timestamps: true, collection: 'Carts' })
export class MongoDBCarts extends Document {
  
  @Prop({ required: true })
  customerId: string;
    
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


    @Prop({ type: [Object], required: false })
  cartsProducts?: { productId: string; productQuantity: number; productDiscount?: number }[];
  }

export const CartsSchema = SchemaFactory.createForClass(MongoDBCarts);

