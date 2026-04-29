import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ServicesDocument = MongoDBServices & Document;

@Schema({ timestamps: true, collection: 'Services' })
export class MongoDBServices extends Document {
  
  @Prop({ required: true })
  name: string;
    
  @Prop({ required: false })
  price: number;
    
  @Prop({ required: false })
  serviceDescription: string;
    
  @Prop({ required: false })
  serviceContract: string;
  
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


}

export const ServicesSchema = SchemaFactory.createForClass(MongoDBServices);

