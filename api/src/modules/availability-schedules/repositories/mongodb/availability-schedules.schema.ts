import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type AvailabilitySchedulesDocument = MongoDBAvailabilitySchedules & Document;

@Schema({ timestamps: true, collection: 'AvailabilitySchedules' })
export class MongoDBAvailabilitySchedules extends Document {
  
  @Prop({ required: true })
  personId: string;
      
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


    @Prop({ type: [Object], required: false })
  availableTimes?: { dayOfWeek: string; startTime: string; endTime: string; duration: number }[];
      @Prop({ type: [Object], required: false })
  unavailableDates?: { date: string; reason?: string }[];
  }

export const AvailabilitySchedulesSchema = SchemaFactory.createForClass(MongoDBAvailabilitySchedules);

