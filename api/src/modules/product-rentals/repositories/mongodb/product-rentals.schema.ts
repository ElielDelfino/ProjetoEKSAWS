import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProductRentalsDocument = MongoDBProductRentals & Document;

@Schema({ timestamps: true, collection: 'ProductRentals' })
export class MongoDBProductRentals extends Document {
  
  @Prop({ required: false })
  customerPersonId: string;
    
  @Prop({ required: false })
  customerCompanyId: string;
        
  @Prop({ required: true })
  responsibleId: string;
    
  @Prop({ required: false })
  observation: string;
    
  @Prop({ required: true })
  total: number;
    
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;

  @Prop({ type: [Object], required: false })
  invoiceUrl?: { name: string; url: string }[];

    @Prop({ type: [Object], required: false })
  productsWithSerialNumber?: { productWithSerialNumberId: string; productWithSerialNumberPrice: number; productWithSerialNumberDiscount?: number; productWithSerialNumberInterest?: number; productWithSerialNumberOtherAddition?: number; productWithSerialNumberSubtotal: number; productWithSerialNumberPrevisionReturnDate: string; productWithSerialNumberReturnDate: string; productWithSerialNumberPaymentDate: string }[];
      @Prop({ type: [Object], required: false })
  products?: { productId?: string; inputQuantity: number; price: number; discount: number; interest: number; otherAddition: number; subtotal: number; previsionReturnDate: string; returnDate: string; paymentDate: string }[];
  }

export const ProductRentalsSchema = SchemaFactory.createForClass(MongoDBProductRentals);

