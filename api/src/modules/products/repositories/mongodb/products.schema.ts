import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProductsDocument = MongoDBProducts & Document;

@Schema({ timestamps: true, collection: 'Products' })
export class MongoDBProducts extends Document {
  
  @Prop({ required: true })
  name: string;
    
  @Prop({ required: false })
  ncmSectionId: string;
    
  @Prop({ required: false })
  ncmPositionId: string;
    
  @Prop({ required: false })
  ncmSubPositionId: string;
    
  @Prop({ required: false })
  ncmItemId: string;
    
  @Prop({ required: false })
  ncmSubItemId: string;
    
  @Prop({ required: true })
  saleMeasure: string;
      
  @Prop({ required: false })
  description: string;
    
  @Prop({ required: true })
  companyId: string;
    
  @Prop({ required: false })
  productModel: string;
    
  @Prop({ required: false })
  ean13: string;
    
  @Prop({ required: false })
  ean14: string;
    
  @Prop({ required: false })
  productsTags: string[];
    
  @Prop({ required: false })
  centimeterWidth: number;
    
  @Prop({ required: false })
  centimeterHeight: number;
    
  @Prop({ required: false })
  centimeterLength: number;
    
  @Prop({ required: false })
  gramWeight: number;
      
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;

  @Prop({ type: [Object], required: false })
  productFileUrls?: { name: string; url: string }[];

    @Prop({ type: [Object], required: false })
  productsInputs?: { productInputId: string; inputQuantity?: number; inputComment?: string }[];
      @Prop({ type: [Object], required: false })
  othersProperties?: { otherProperty: string; otherValue: number }[];
  }

export const ProductsSchema = SchemaFactory.createForClass(MongoDBProducts);

