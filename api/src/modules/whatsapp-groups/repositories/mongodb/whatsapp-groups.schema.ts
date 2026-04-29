import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type WhatsappGroupsDocument = MongoDBWhatsappGroups & Document;

@Schema({ timestamps: true, collection: 'WhatsappGroups' })
export class MongoDBWhatsappGroups extends Document {
  
  @Prop({ required: true })
  name: string;
    
  @Prop({ required: true })
  members: string[];
  
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


}

export const WhatsappGroupsSchema = SchemaFactory.createForClass(MongoDBWhatsappGroups);

