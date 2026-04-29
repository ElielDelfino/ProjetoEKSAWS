import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TasksDocument = MongoDBTasks & Document;

@Schema({ timestamps: true, collection: 'Tasks' })
export class MongoDBTasks extends Document {
  
  @Prop({ required: true })
  projectId: string;
    
  @Prop({ required: true })
  title: string;
    
  @Prop({ required: false })
  description: string;
      
  @Prop({ required: true })
  priority: number;
    
  @Prop({ required: true })
  complexity: number;
    
  @Prop({ required: true })
  status: string;
    
  @Prop({ required: false })
  expectedDeliveryDate: string;
    
  @Prop({ required: false })
  startDate: string;
    
  @Prop({ required: false })
  developerId: string;
    
  @Prop({ required: false })
  validatorId: string;
    
  @Prop({ required: false })
  approverId: string;
        
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;

  @Prop({ type: [Object], required: false })
  fileUrl?: { name: string; url: string }[];

    @Prop({ type: [Object], required: false })
  deliveries?: { dueDate: string; deliveryComment?: string }[];
      @Prop({ type: [Object], required: false })
  validations?: { validationDate: string; validationComment?: string; fileUrlValidation?: string }[];
      @Prop({ type: [Object], required: false })
  approvals?: { approvalDate: string; approvalComment?: string; fileUrlApproval?: string }[];
  }

export const TasksSchema = SchemaFactory.createForClass(MongoDBTasks);

