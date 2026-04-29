import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type JobPositionsDocument = MongoDBJobPositions & Document;

@Schema({ timestamps: true, collection: 'JobPositions' })
export class MongoDBJobPositions extends Document {
  
  @Prop({ required: true })
  name: string;
    
  @Prop({ required: true })
  description: string;
  
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


}

export const JobPositionsSchema = SchemaFactory.createForClass(MongoDBJobPositions);

