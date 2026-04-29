import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PeopleDocument = MongoDBPeople & Document;

@Schema({ timestamps: true, collection: 'People' })
export class MongoDBPeople extends Document {
  
  @Prop({ required: true })
  country: string;
    
  @Prop({ required: false, unique: false })
  cpf: string;
      
  @Prop({ required: true })
  name: string;
    
  @Prop({ required: false })
  gender: string;
    
  @Prop({ required: false })
  birthday: string;
    
  @Prop({ required: false })
  maritalStatus: string;
    
  @Prop({ required: false })
  phoneOneDdi: string;
    
  @Prop({ required: false })
  phoneOne: string;
    
  @Prop({ required: false })
  emailOne: string;
    
  @Prop({ required: false })
  mainAddressZipCode: string;
    
  @Prop({ required: false })
  mainAddressStreet: string;
    
  @Prop({ required: false })
  mainAddressNumber: string;
    
  @Prop({ required: false })
  mainAddressDistrict: string;
    
  @Prop({ required: false })
  mainAddressComplement: string;
    
  @Prop({ required: false })
  mainAddressCity: string;
    
  @Prop({ required: false })
  mainAddressState: string;
    
  @Prop({ required: false })
  mainAddressLatitude: string;
    
  @Prop({ required: false })
  mainAddressLongitude: string;
    
  @Prop({ required: false })
  otherAddressZipCode: string;
    
  @Prop({ required: false })
  otherAddressStreet: string;
    
  @Prop({ required: false })
  otherAddressNumber: string;
    
  @Prop({ required: false })
  otherAddressDistrict: string;
    
  @Prop({ required: false })
  otherAddressComplement: string;
    
  @Prop({ required: false })
  otherAddressCity: string;
    
  @Prop({ required: false })
  otherAddressState: string;
    
  @Prop({ required: false })
  otherAddressLatitude: string;
    
  @Prop({ required: false })
  otherAddressLongitude: string;
    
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
  rg: string;
    
  @Prop({ required: false })
  rgIssueDate: string;
    
  @Prop({ required: false })
  rgExpiryDate: string;
      
  @Prop({ required: false, unique: false })
  passport: string;
    
  @Prop({ required: false })
  passportIssueDate: string;
    
  @Prop({ required: false })
  passportExpiryDate: string;
        
  @Prop({ required: false })
  nickname: string;
    
  @Prop({ required: false })
  personDescription: string;
  
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;

  @Prop({ type: [Object], required: false })
  cpfFile?: { name: string; url: string }[];
  @Prop({ type: [Object], required: false })
  rgFile?: { name: string; url: string }[];
  @Prop({ type: [Object], required: false })
  passportFile?: { name: string; url: string }[];
  @Prop({ type: [Object], required: false })
  pictureUrl?: { name: string; url: string }[];

}

export const PeopleSchema = SchemaFactory.createForClass(MongoDBPeople);

PeopleSchema.index({ cpf: 1, workspace: 1 }, { unique: true, sparse: true });
PeopleSchema.index({ passport: 1, workspace: 1 }, { unique: true, sparse: true });
