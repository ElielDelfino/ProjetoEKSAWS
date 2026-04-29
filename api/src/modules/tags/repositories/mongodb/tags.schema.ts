import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TagsDocument = MongoDBTags & Document;

@Schema({ timestamps: true, collection: 'Tags' })
export class MongoDBTags extends Document {
  
  @Prop({ required: true, unique: false })
  name: string;
    
  @Prop({ required: true, unique: false })
  identifier: string;
  
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


}

export const TagsSchema = SchemaFactory.createForClass(MongoDBTags);

TagsSchema.index({ name: 1, workspace: 1 }, { unique: true, sparse: true });
TagsSchema.index({ identifier: 1, workspace: 1 }, { unique: true, sparse: true });
