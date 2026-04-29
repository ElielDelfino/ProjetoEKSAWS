import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type AppointmentByAisDocument = MongoDBAppointmentByAis & Document;

@Schema({ timestamps: true, collection: 'AppointmentByAis' })
export class MongoDBAppointmentByAis extends Document {
  
  @Prop({ required: false })
  availabilityScheduleId: string;
    
  @Prop({ required: false })
  title: string;
    
  @Prop({ required: false })
  description: string;
    
  @Prop({ required: false })
  appointmentDate: string;
    
  @Prop({ required: true })
  appointmentTime: string;
    
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


    @Prop({ type: [Object], required: false })
  involved?: string[];
  }

export const AppointmentByAisSchema = SchemaFactory.createForClass(MongoDBAppointmentByAis);

