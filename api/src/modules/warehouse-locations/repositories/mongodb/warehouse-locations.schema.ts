import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type WarehouseLocationsDocument = MongoDBWarehouseLocations & Document;

@Schema({ timestamps: true, collection: 'WarehouseLocations' })
export class MongoDBWarehouseLocations extends Document {
  
  @Prop({ required: true })
  name: string;
    
  @Prop({ required: false })
  description: string;
  
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


}

export const WarehouseLocationsSchema = SchemaFactory.createForClass(MongoDBWarehouseLocations);

