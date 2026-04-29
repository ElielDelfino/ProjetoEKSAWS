import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProjectListsDocument = MongoDBProjectLists & Document;

@Schema({ timestamps: true, collection: 'ProjectLists' })
export class MongoDBProjectLists extends Document {
  
  @Prop({ required: true })
  title: string;
    
  @Prop({ required: true, unique: false })
  identifier: string;
    
  @Prop({ required: false })
  userStory: string;
      
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


    @Prop({ type: [Object], required: false })
  listElements?: { listElementLabel?: string; listElementProperty?: string; listElementType?: string; listElementDataType?: string; listElementIsHtml?: string; listElementIsLink?: string; listElementIsTimestamp?: string; listElementIsMultiple?: string; listElementIsExpansible?: string; listElementCallToActionLink?: string; listElementCallToActionUsePropertyAsQuery?: string; listElementBusinessRules?: string }[];
      @Prop({ type: [Object], required: false })
  businessRules?: { ruleDescription?: string; businessRulesSubrules?: string }[];
  }

export const ProjectListsSchema = SchemaFactory.createForClass(MongoDBProjectLists);

ProjectListsSchema.index({ identifier: 1, workspace: 1 }, { unique: true, sparse: true });
