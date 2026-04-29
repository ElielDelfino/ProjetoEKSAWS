import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProjectFormsDocument = MongoDBProjectForms & Document;

@Schema({ timestamps: true, collection: 'ProjectForms' })
export class MongoDBProjectForms extends Document {
  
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
  projectFormsElements?: { formElementType: string; formElementName?: string; formElementLabel?: string; formElementTitle?: string; formElementDataType?: string; formElementIsRequired?: string; formElementOptions?: string; formElementEndpoint?: string; formElementLabelFields?: string; formElementParamsToFilters?: string; formElementParamType?: string; formElementValueField?: string; formElementRelatedEntity?: string; formElementConditions?: string }[];
      @Prop({ type: [Object], required: false })
  businessRules?: { ruleDescription?: string; businessRulesSubrules?: string }[];
  }

export const ProjectFormsSchema = SchemaFactory.createForClass(MongoDBProjectForms);

ProjectFormsSchema.index({ identifier: 1, workspace: 1 }, { unique: true, sparse: true });
