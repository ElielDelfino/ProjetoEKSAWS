import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProjectsDocument = MongoDBProjects & Document;

@Schema({ timestamps: true, collection: 'Projects' })
export class MongoDBProjects extends Document {
  
  @Prop({ required: true })
  title: string;
    
  @Prop({ required: true })
  identifier: string;
    
  @Prop({ required: false })
  description: string;
    
  @Prop({ required: true })
  projectsTypes: string[];
        
  @Prop({ required: false })
  businessValue: string;
    
  @Prop({ required: false })
  targetMarket: string;
    
  @Prop({ required: false })
  benchmarkings: string;
    
  @Prop({ required: false })
  legalIssues: string;
    
  @Prop({ required: false })
  ethicalIssues: string;
    
  @Prop({ required: false })
  afterSales: string;
    
  @Prop({ required: false })
  monetization: string;
      
  @Prop({ required: false })
  flow: string;
    
  @Prop({ required: false })
  baseUrl: string;
    
  @Prop({ required: false })
  frontendFramework: string;
    
  @Prop({ required: false })
  frontendUiKit: string;
    
  @Prop({ required: false })
  backendFramework: string;
    
  @Prop({ required: false })
  provider: string;
    
  @Prop({ required: false })
  connectionString: string;
    
  @Prop({ required: false })
  databaseName: string;
    
  @Prop({ required: false })
  username: string;
    
  @Prop({ required: false })
  password: string;
    
  @Prop({ required: false })
  host: string;
    
  @Prop({ required: false })
  port: number;
    
  @Prop({ required: false })
  type: string;
    
  @Prop({ required: false })
  publicBucketName: string;
    
  @Prop({ required: false })
  privateBucketName: string;
    
  @Prop({ required: false })
  privateKey: string;
    
  @Prop({ required: false })
  smtpUser: string;
    
  @Prop({ required: false })
  smtpPass: string;
    
  @Prop({ required: false })
  smtpHost: string;
    
  @Prop({ required: false })
  smtpPort: number;
    
  @Prop({ required: false })
  smtpSecure: string;
    
  @Prop({ required: false })
  smtpFrom: string;
        
  @Prop({ required: false })
  linkToProjectDesignSystem: string;
    
  @Prop({ required: false })
  linkToProjectDesignToSprints: string;
    
  @Prop({ required: false })
  linkToProjectDesignDiscovery: string;
    
  @Prop({ required: false })
  linkToBackendGitRepository: string;
    
  @Prop({ required: false })
  linkToFrontendGitRepository: string;
    
  @Prop({ required: false })
  linkToSprints: string;
    
  @Prop({ required: false })
  linkToProjectManagementTool: string;
    
  @Prop({ required: false })
  linkToProjectTechnicalDocumentation: string;
    
  @Prop({ required: false })
  linkToCloudComputingFrontendProvider: string;
    
  @Prop({ required: false })
  linkToCloudComputingBackendProvider: string;
    
  @Prop({ required: false })
  linkToCloudComputingDatabaseProvider: string;
    
  @Prop({ required: false })
  linkToCloudComputingStorageProvider: string;
    
  @Prop({ required: false })
  linkToCloudComputingMonitoringProvider: string;
    
  @Prop({ required: false })
  linkToCloudComputingDeploymentProvider: string;
    
  @Prop({ required: false })
  linkToUsersAndPasswords: string;
  
  @Prop({ required: true })
  workspace: string;

  @Prop({ required: true })
  createdBy: string;


    @Prop({ type: [Object], required: false })
  projectsPeople?: { personId?: string; projectsPeopleRelationships?: string }[];
      @Prop({ type: [Object], required: false })
  projectsCompanies?: { companyId?: string; projectsCompaniesRelationships?: string }[];
      @Prop({ type: [Object], required: false })
  projectsFiles?: { fileName: string; fileDescription?: string; fileUrl?: string }[];
      @Prop({ type: [Object], required: false })
  projectsModules?: string[];
      @Prop({ type: [Object], required: false })
  projectsBusinessRules?: { ruleDescription?: string; projectsBusinessRulesSubrules?: string }[];
  }

export const ProjectsSchema = SchemaFactory.createForClass(MongoDBProjects);

