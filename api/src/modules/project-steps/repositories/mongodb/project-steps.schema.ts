import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProjectStepsDocument = MongoDBProjectSteps & Document;

@Schema({ timestamps: true, collection: 'ProjectSteps' })
export class MongoDBProjectSteps extends Document {
  
  @Prop({ required: true })
  stepTitle: string;
    
  @Prop({ required: false })
  stepDescription: string;
    
  @Prop({ required: true })
  projectId: string;
      
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


    @Prop({ type: [Object], required: false })
  projectsModules?: string[];
      @Prop({ type: [Object], required: false })
  projectStepsStatuses?: { stepStatus?: string; stepStatusStartDate?: string; stepStatusEndDate?: string; stepStatusResponsiblePersonId?: string; stepStatusResponsibleCompanyId?: string; stepStatusCommments?: string; projectStepsStatusesFileUrls?: string }[];
  }

export const ProjectStepsSchema = SchemaFactory.createForClass(MongoDBProjectSteps);

