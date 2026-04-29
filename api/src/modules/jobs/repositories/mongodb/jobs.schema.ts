import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type JobsDocument = MongoDBJobs & Document;

@Schema({ timestamps: true, collection: 'Jobs' })
export class MongoDBJobs extends Document {
  
  @Prop({ required: true })
  jobDescription: string;
    
  @Prop({ required: true })
  jobCode: string;
  
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


}

export const JobsSchema = SchemaFactory.createForClass(MongoDBJobs);

