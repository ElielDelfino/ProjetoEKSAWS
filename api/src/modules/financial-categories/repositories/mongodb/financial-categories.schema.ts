import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type FinancialCategoriesDocument = MongoDBFinancialCategories & Document;

@Schema({ timestamps: true, collection: 'FinancialCategories' })
export class MongoDBFinancialCategories extends Document {
  
  @Prop({ required: true })
  name: string;
    
  @Prop({ required: true })
  type: string;
    
  @Prop({ required: false })
  code: string;
    
  @Prop({ required: false })
  parentCategoryId: string;
    
  @Prop({ required: false })
  description: string;
  
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


}

export const FinancialCategoriesSchema = SchemaFactory.createForClass(MongoDBFinancialCategories);

