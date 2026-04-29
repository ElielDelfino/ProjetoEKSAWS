import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type HumanResourcesDocument = MongoDBHumanResources & Document;

@Schema({ timestamps: true, collection: 'HumanResources' })
export class MongoDBHumanResources extends Document {
  
  @Prop({ required: true })
  personId: string;
    
  @Prop({ required: true })
  jobId: string;
    
  @Prop({ required: true })
  jobPositionId: string;
    
  @Prop({ required: true })
  admissionDate: string;
    
  @Prop({ required: false })
  humanResourceSkillsId: string[];
  
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


}

export const HumanResourcesSchema = SchemaFactory.createForClass(MongoDBHumanResources);

