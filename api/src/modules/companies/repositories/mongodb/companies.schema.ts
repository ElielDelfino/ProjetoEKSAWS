import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type CompaniesDocument = MongoDBCompanies & Document;

@Schema({ timestamps: true, collection: 'Companies' })
export class MongoDBCompanies extends Document {
  
  @Prop({ required: true })
  country: string;
    
  @Prop({ required: false, unique: false })
  cnpj: string;
    
  @Prop({ required: true })
  name: string;
    
  @Prop({ required: false })
  businessName: string;
    
  @Prop({ required: false })
  birthday: string;
    
  @Prop({ required: false })
  legalNature: string;
    
  @Prop({ required: false })
  stateRegistration: string;
    
  @Prop({ required: false })
  municipalRegistration: string;
    
  @Prop({ required: false })
  description: string;
      
  @Prop({ required: false })
  companyPartnersId: string[];
    
  @Prop({ required: false })
  phoneOneDdi: string;
    
  @Prop({ required: false })
  phoneOne: string;
    
  @Prop({ required: true })
  emailOne: string;
    
  @Prop({ required: false })
  addressOneZipCode: string;
    
  @Prop({ required: false })
  addressOneStreet: string;
    
  @Prop({ required: false })
  addressOneDistrict: string;
    
  @Prop({ required: false })
  addressOneNumber: string;
    
  @Prop({ required: false })
  addressOneComplement: string;
    
  @Prop({ required: false })
  addressOneCity: string;
    
  @Prop({ required: false })
  addressOneState: string;
    
  @Prop({ required: false })
  addressOneLatitude: string;
    
  @Prop({ required: false })
  addressOneLongitude: string;
    
  @Prop({ required: false })
  addressTwoZipCode: string;
    
  @Prop({ required: false })
  addressTwoStreet: string;
    
  @Prop({ required: false })
  addressTwoDistrict: string;
    
  @Prop({ required: false })
  addressTwoNumber: string;
    
  @Prop({ required: false })
  addressTwoComplement: string;
    
  @Prop({ required: false })
  addressTwoCity: string;
    
  @Prop({ required: false })
  addressTwoState: string;
    
  @Prop({ required: false })
  addressTwoLatitude: string;
    
  @Prop({ required: false })
  addressTwoLongitude: string;
    
  @Prop({ required: false })
  phoneTwoDdi: string;
    
  @Prop({ required: false })
  phoneTwo: string;
    
  @Prop({ required: false })
  emailTwo: string;
    
  @Prop({ required: false })
  siteOne: string;
    
  @Prop({ required: false })
  siteTwo: string;
    
  @Prop({ required: false })
  linkedin: string;
    
  @Prop({ required: false })
  instagram: string;
    
  @Prop({ required: false })
  facebook: string;
    
  @Prop({ required: false })
  lid: string;
  
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;

  @Prop({ type: [Object], required: false })
  logo?: { name: string; url: string }[];

}

export const CompaniesSchema = SchemaFactory.createForClass(MongoDBCompanies);

CompaniesSchema.index({ cnpj: 1, workspace: 1 }, { unique: true, sparse: true });
