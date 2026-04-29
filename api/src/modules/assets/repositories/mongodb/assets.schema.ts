import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type AssetsDocument = MongoDBAssets & Document;

@Schema({ timestamps: true, collection: 'Assets' })
export class MongoDBAssets extends Document {
  
  @Prop({ required: true })
  assetName: string;
    
  @Prop({ required: false })
  assetDescription: string;
    
  @Prop({ required: true })
  assetPurchaseValue: number;
    
  @Prop({ required: false })
  assetResidualValue: number;
    
  @Prop({ required: true })
  assetUsefulLife: number;
    
  @Prop({ required: false })
  personId: string;
    
  @Prop({ required: true })
  assetDepreciationMethod: string;
    
  @Prop({ required: true })
  paymentDate: string;
    
  @Prop({ required: false })
  financeId: string;
  
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


}

export const AssetsSchema = SchemaFactory.createForClass(MongoDBAssets);

