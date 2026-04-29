import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type GatewayCreditCardsDocument = MongoDBGatewayCreditCards & Document;

@Schema({ timestamps: true, collection: 'GatewayCreditCards' })
export class MongoDBGatewayCreditCards extends Document {
  
  @Prop({ required: true })
  name: string;
    
  @Prop({ required: true })
  cardId: string;
    
  @Prop({ required: true })
  uniqueId: string;
    
  @Prop({ required: true })
  cardNickname: string;
  
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


}

export const GatewayCreditCardsSchema = SchemaFactory.createForClass(MongoDBGatewayCreditCards);

