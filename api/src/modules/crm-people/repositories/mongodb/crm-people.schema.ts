import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type CrmPeopleDocument = MongoDBCrmPeople & Document;

@Schema({ timestamps: true, collection: 'CrmPeople' })
export class MongoDBCrmPeople extends Document {
  
  @Prop({ required: true })
  personId: string;
    
  @Prop({ required: true })
  status: string;
  
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


}

export const CrmPeopleSchema = SchemaFactory.createForClass(MongoDBCrmPeople);

