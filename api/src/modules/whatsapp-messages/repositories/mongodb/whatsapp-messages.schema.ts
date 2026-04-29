import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type WhatsappMessagesDocument = MongoDBWhatsappMessages & Document;

@Schema({ timestamps: true, collection: 'WhatsappMessages' })
export class MongoDBWhatsappMessages extends Document {
  
  @Prop({ required: true })
  type: string;
    
  @Prop({ required: false })
  people: string[];
    
  @Prop({ required: true })
  message: string;
  
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


}

export const WhatsappMessagesSchema = SchemaFactory.createForClass(MongoDBWhatsappMessages);

