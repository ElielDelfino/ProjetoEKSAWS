import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProjectModulesDocument = MongoDBProjectModules & Document;

@Schema({ timestamps: true, collection: 'ProjectModules' })
export class MongoDBProjectModules extends Document {
  
  @Prop({ required: true, unique: false })
  title: string;
    
  @Prop({ required: true, unique: false })
  identifier: string;
    
  @Prop({ required: false })
  icon: string;
    
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


    @Prop({ type: [Object], required: false })
  projectModulesBusinessRules?: { ruleDescription?: string; projectModulesBusinessRulesSubrules?: string }[];
  }

export const ProjectModulesSchema = SchemaFactory.createForClass(MongoDBProjectModules);

ProjectModulesSchema.index({ title: 1, workspace: 1 }, { unique: true, sparse: true });
ProjectModulesSchema.index({ identifier: 1, workspace: 1 }, { unique: true, sparse: true });
