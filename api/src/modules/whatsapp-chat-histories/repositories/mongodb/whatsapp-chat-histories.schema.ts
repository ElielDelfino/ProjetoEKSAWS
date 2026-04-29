import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type WhatsappChatHistoriesDocument = MongoDBWhatsappChatHistories & Document;

@Schema({ timestamps: true, collection: 'WhatsappChatHistories' })
export class MongoDBWhatsappChatHistories extends Document {
  
  @Prop({ required: true })
  lid: string;
    
  @Prop({ required: true })
  jid: string;
    
  @Prop({ required: true })
  role: string;
    
  @Prop({ required: false })
  content: string;
    
  @Prop({ required: true })
  rawParts: string;
    
  @Prop({ required: true })
  timestamp: Date;
  
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


}

export const WhatsappChatHistoriesSchema = SchemaFactory.createForClass(MongoDBWhatsappChatHistories);

