import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type CrmCompaniesDocument = MongoDBCrmCompanies & Document;

@Schema({ timestamps: true, collection: 'CrmCompanies' })
export class MongoDBCrmCompanies extends Document {
  
  @Prop({ required: true })
  companyId: string;
    
  @Prop({ required: true })
  status: string;
  
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


}

export const CrmCompaniesSchema = SchemaFactory.createForClass(MongoDBCrmCompanies);

