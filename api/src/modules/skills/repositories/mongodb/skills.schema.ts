import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type SkillsDocument = MongoDBSkills & Document;

@Schema({ timestamps: true, collection: 'Skills' })
export class MongoDBSkills extends Document {
  
  @Prop({ required: true })
  name: string;
    
  @Prop({ required: false })
  description: string;
  
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


}

export const SkillsSchema = SchemaFactory.createForClass(MongoDBSkills);

