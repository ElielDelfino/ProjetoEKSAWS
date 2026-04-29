import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PersonByAisDocument = MongoDBPersonByAis & Document;

@Schema({ timestamps: true, collection: 'PersonByAis' })
export class MongoDBPersonByAis extends Document {
  
  @Prop({ required: true })
  name: string;
    
  @Prop({ required: false })
  email: string;
    
  @Prop({ required: false })
  phone: string;
    
  @Prop({ required: false })
  lid: string;
    
  @Prop({ required: false })
  uniqueId: string;
    
  @Prop({ required: false })
  birthday: Date;
    
  @Prop({ required: false })
  gender: string;
    
  @Prop({ required: true })
  status: string;
  
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


}

export const PersonByAisSchema = SchemaFactory.createForClass(MongoDBPersonByAis);

