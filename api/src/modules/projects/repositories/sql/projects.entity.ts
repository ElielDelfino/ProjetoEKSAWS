import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity('projectss')
export class ProjectsEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  _id: string;

  
    @Column({ type: 'text', nullable: false })
  title: string;
      
    @Column({ type: 'text', nullable: false })
  identifier: string;
      
    @Column({ type: 'text', nullable: true })
  description: string;
      
    @Column({ type: 'text', nullable: false })
  projectsTypes: any;
          
    @Column({ type: 'text', nullable: true })
  businessValue: string;
      
    @Column({ type: 'text', nullable: true })
  targetMarket: string;
      
    @Column({ type: 'text', nullable: true })
  benchmarkings: string;
      
    @Column({ type: 'text', nullable: true })
  legalIssues: string;
      
    @Column({ type: 'text', nullable: true })
  ethicalIssues: string;
      
    @Column({ type: 'text', nullable: true })
  afterSales: string;
      
    @Column({ type: 'text', nullable: true })
  monetization: string;
        
    @Column({ type: 'text', nullable: true })
  flow: string;
      
    @Column({ type: 'text', nullable: true })
  baseUrl: string;
      
    @Column({ type: 'text', nullable: true })
  frontendFramework: string;
      
    @Column({ type: 'text', nullable: true })
  frontendUiKit: string;
      
    @Column({ type: 'text', nullable: true })
  backendFramework: string;
      
    @Column({ type: 'text', nullable: true })
  provider: string;
      
    @Column({ type: 'text', nullable: true })
  connectionString: string;
      
    @Column({ type: 'text', nullable: true })
  databaseName: string;
      
    @Column({ type: 'text', nullable: true })
  username: string;
      
    @Column({ type: 'text', nullable: true })
  password: string;
      
    @Column({ type: 'text', nullable: true })
  host: string;
      
    @Column({ type: 'int', nullable: true })
  port: number;
      
    @Column({ type: 'text', nullable: true })
  type: string;
      
    @Column({ type: 'text', nullable: true })
  publicBucketName: string;
      
    @Column({ type: 'text', nullable: true })
  privateBucketName: string;
      
    @Column({ type: 'text', nullable: true })
  privateKey: string;
      
    @Column({ type: 'text', nullable: true })
  smtpUser: string;
      
    @Column({ type: 'text', nullable: true })
  smtpPass: string;
      
    @Column({ type: 'text', nullable: true })
  smtpHost: string;
      
    @Column({ type: 'int', nullable: true })
  smtpPort: number;
      
    @Column({ type: 'text', nullable: true })
  smtpSecure: any;
      
    @Column({ type: 'text', nullable: true })
  smtpFrom: string;
          
    @Column({ type: 'text', nullable: true })
  linkToProjectDesignSystem: string;
      
    @Column({ type: 'text', nullable: true })
  linkToProjectDesignToSprints: string;
      
    @Column({ type: 'text', nullable: true })
  linkToProjectDesignDiscovery: string;
      
    @Column({ type: 'text', nullable: true })
  linkToBackendGitRepository: string;
      
    @Column({ type: 'text', nullable: true })
  linkToFrontendGitRepository: string;
      
    @Column({ type: 'text', nullable: true })
  linkToSprints: string;
      
    @Column({ type: 'text', nullable: true })
  linkToProjectManagementTool: string;
      
    @Column({ type: 'text', nullable: true })
  linkToProjectTechnicalDocumentation: string;
      
    @Column({ type: 'text', nullable: true })
  linkToCloudComputingFrontendProvider: string;
      
    @Column({ type: 'text', nullable: true })
  linkToCloudComputingBackendProvider: string;
      
    @Column({ type: 'text', nullable: true })
  linkToCloudComputingDatabaseProvider: string;
      
    @Column({ type: 'text', nullable: true })
  linkToCloudComputingStorageProvider: string;
      
    @Column({ type: 'text', nullable: true })
  linkToCloudComputingMonitoringProvider: string;
      
    @Column({ type: 'text', nullable: true })
  linkToCloudComputingDeploymentProvider: string;
      
    @Column({ type: 'text', nullable: true })
  linkToUsersAndPasswords: string;
    
  @Column({ nullable: false })
  workspace: string;

  @Column({ nullable: false })
  createdBy: string;


    @Column({ type: 'simple-json', nullable: true })
  projectsPeople?: { personId?: string; projectsPeopleRelationships?: string[] }[];
      @Column({ type: 'simple-json', nullable: true })
  projectsCompanies?: { companyId?: string; projectsCompaniesRelationships?: string[] }[];
      @Column({ type: 'simple-json', nullable: true })
  projectsFiles?: { fileName: string; fileDescription?: string; fileUrl?: string }[];
      @Column({ type: 'simple-array', nullable: true })
  projectsModules?: string[];
      @Column({ type: 'simple-json', nullable: true })
  projectsBusinessRules?: { ruleDescription?: string; projectsBusinessRulesSubrules?: any[] }[];
  
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
