import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";


import { Types } from 'mongoose';

// import { People } from '../../people/models/people.model';

// import { Companies } from '../../companies/models/companies.model';

// import { ProjectModules } from '../../project-modules/models/project-modules.model';

export class ProjectsPerson {

  @ApiProperty({
        example: 'Sample personId',
    description: 'personId value',
      })
    @IsOptional()
      @IsString()
    personId?: any;
    @ApiProperty({
    description: 'person related data',
    required: false,
  })
  @IsOptional()
  person?: any;
  
  @ApiProperty({
        example: 'Sample projectsPeopleRelationships',
    description: 'projectsPeopleRelationships value',
      })
    @IsOptional()
      projectsPeopleRelationships?: string[];
  }
export class ProjectsCompany {

  @ApiProperty({
        example: 'Sample companyId',
    description: 'companyId value',
      })
    @IsOptional()
      @IsString()
    companyId?: any;
    @ApiProperty({
    description: 'company related data',
    required: false,
  })
  @IsOptional()
  company?: any;
  
  @ApiProperty({
        example: 'Sample projectsCompaniesRelationships',
    description: 'projectsCompaniesRelationships value',
      })
    @IsOptional()
      projectsCompaniesRelationships?: string[];
  }
export class ProjectsFile {

  @ApiProperty({
        example: 'Sample fileName',
    description: 'fileName value',
      })
    @IsNotEmpty()
      @IsString()
    fileName: string;
  
  @ApiProperty({
        example: 'Sample fileDescription',
    description: 'fileDescription value',
      })
    @IsOptional()
      @IsString()
    fileDescription?: string;
  
  @ApiProperty({
        example: 'Sample fileUrl',
    description: 'fileUrl value',
      })
    @IsOptional()
      @IsString()
    fileUrl?: string;
  }
export class ProjectsModule {

  @ApiProperty({
        example: 'Sample projectModuleId',
    description: 'projectModuleId value',
      })
    @IsOptional()
      @IsString()
    projectModuleId?: any;
    @ApiProperty({
    description: 'projectModule related data',
    required: false,
  })
  @IsOptional()
  projectModule?: any;
  }
export class ProjectsBusinessRule {

  @ApiProperty({
        example: 'Sample ruleDescription',
    description: 'ruleDescription value',
      })
    @IsOptional()
      @IsString()
    ruleDescription?: string;
  
  @ApiProperty({
        example: 'Sample projectsBusinessRulesSubrules',
    description: 'projectsBusinessRulesSubrules value',
      })
    @IsOptional()
      projectsBusinessRulesSubrules?: any[];
  }

export class Projects {
  
  @ApiProperty({
        example: 'Sample title',
    description: 'title value',
      })
    @IsNotEmpty()
      @IsString()
    title: string;
    
  @ApiProperty({
        example: 'Sample identifier',
    description: 'identifier value',
      })
    @IsNotEmpty()
      @IsString()
    identifier: string;
    
  @ApiProperty({
        example: 'Sample description',
    description: 'description value',
      })
    @IsOptional()
      @IsString()
    description?: string;
    
  @ApiProperty({
        example: 'Sample projectsTypes',
    description: 'projectsTypes value',
      })
    @IsNotEmpty()
      projectsTypes: string[];
        
  @ApiProperty({
        example: 'Sample businessValue',
    description: 'businessValue value',
      })
    @IsOptional()
      @IsString()
    businessValue?: string;
    
  @ApiProperty({
        example: 'Sample targetMarket',
    description: 'targetMarket value',
      })
    @IsOptional()
      @IsString()
    targetMarket?: string;
    
  @ApiProperty({
        example: 'Sample benchmarkings',
    description: 'benchmarkings value',
      })
    @IsOptional()
      @IsString()
    benchmarkings?: string;
    
  @ApiProperty({
        example: 'Sample legalIssues',
    description: 'legalIssues value',
      })
    @IsOptional()
      @IsString()
    legalIssues?: string;
    
  @ApiProperty({
        example: 'Sample ethicalIssues',
    description: 'ethicalIssues value',
      })
    @IsOptional()
      @IsString()
    ethicalIssues?: string;
    
  @ApiProperty({
        example: 'Sample afterSales',
    description: 'afterSales value',
      })
    @IsOptional()
      @IsString()
    afterSales?: string;
    
  @ApiProperty({
        example: 'Sample monetization',
    description: 'monetization value',
      })
    @IsOptional()
      @IsString()
    monetization?: string;
      
  @ApiProperty({
        example: 'Sample flow',
    description: 'flow value',
      })
    @IsOptional()
      @IsString()
    flow?: string;
    
  @ApiProperty({
        example: 'Sample baseUrl',
    description: 'baseUrl value',
      })
    @IsOptional()
      @IsString()
    baseUrl?: string;
    
  @ApiProperty({
        example: 'Sample frontendFramework',
    description: 'frontendFramework value',
      })
    @IsOptional()
      @IsString()
    frontendFramework?: string;
    
  @ApiProperty({
        example: 'Sample frontendUiKit',
    description: 'frontendUiKit value',
      })
    @IsOptional()
      @IsString()
    frontendUiKit?: string;
    
  @ApiProperty({
        example: 'Sample backendFramework',
    description: 'backendFramework value',
      })
    @IsOptional()
      @IsString()
    backendFramework?: string;
    
  @ApiProperty({
        example: 'Sample provider',
    description: 'provider value',
      })
    @IsOptional()
      @IsString()
    provider?: string;
    
  @ApiProperty({
        example: 'Sample connectionString',
    description: 'connectionString value',
      })
    @IsOptional()
      @IsString()
    connectionString?: string;
    
  @ApiProperty({
        example: 'Sample databaseName',
    description: 'databaseName value',
      })
    @IsOptional()
      @IsString()
    databaseName?: string;
    
  @ApiProperty({
        example: 'Sample username',
    description: 'username value',
      })
    @IsOptional()
      @IsString()
    username?: string;
    
  @ApiProperty({
        example: 'Sample password',
    description: 'password value',
      })
    @IsOptional()
      @IsString()
    password?: string;
    
  @ApiProperty({
        example: 'Sample host',
    description: 'host value',
      })
    @IsOptional()
      @IsString()
    host?: string;
    
  @ApiProperty({
        example: 5,
    description: 'port number',
      })
    @IsOptional()
      @IsNumber()
    port?: number;
    
  @ApiProperty({
        example: 'Sample type',
    description: 'type value',
      })
    @IsOptional()
      @IsString()
    type?: string;
    
  @ApiProperty({
        example: 'Sample publicBucketName',
    description: 'publicBucketName value',
      })
    @IsOptional()
      @IsString()
    publicBucketName?: string;
    
  @ApiProperty({
        example: 'Sample privateBucketName',
    description: 'privateBucketName value',
      })
    @IsOptional()
      @IsString()
    privateBucketName?: string;
    
  @ApiProperty({
        example: 'Sample privateKey',
    description: 'privateKey value',
      })
    @IsOptional()
      @IsString()
    privateKey?: string;
    
  @ApiProperty({
        example: 'Sample smtpUser',
    description: 'smtpUser value',
      })
    @IsOptional()
      @IsString()
    smtpUser?: string;
    
  @ApiProperty({
        example: 'Sample smtpPass',
    description: 'smtpPass value',
      })
    @IsOptional()
      @IsString()
    smtpPass?: string;
    
  @ApiProperty({
        example: 'Sample smtpHost',
    description: 'smtpHost value',
      })
    @IsOptional()
      @IsString()
    smtpHost?: string;
    
  @ApiProperty({
        example: 5,
    description: 'smtpPort number',
      })
    @IsOptional()
      @IsNumber()
    smtpPort?: number;
    
  @ApiProperty({
        example: 'Sample smtpSecure',
    description: 'smtpSecure value',
      })
    @IsOptional()
      smtpSecure?: boolean;
    
  @ApiProperty({
        example: 'Sample smtpFrom',
    description: 'smtpFrom value',
      })
    @IsOptional()
      @IsString()
    smtpFrom?: string;
        
  @ApiProperty({
        example: 'Sample linkToProjectDesignSystem',
    description: 'linkToProjectDesignSystem value',
      })
    @IsOptional()
      @IsString()
    linkToProjectDesignSystem?: string;
    
  @ApiProperty({
        example: 'Sample linkToProjectDesignToSprints',
    description: 'linkToProjectDesignToSprints value',
      })
    @IsOptional()
      @IsString()
    linkToProjectDesignToSprints?: string;
    
  @ApiProperty({
        example: 'Sample linkToProjectDesignDiscovery',
    description: 'linkToProjectDesignDiscovery value',
      })
    @IsOptional()
      @IsString()
    linkToProjectDesignDiscovery?: string;
    
  @ApiProperty({
        example: 'Sample linkToBackendGitRepository',
    description: 'linkToBackendGitRepository value',
      })
    @IsOptional()
      @IsString()
    linkToBackendGitRepository?: string;
    
  @ApiProperty({
        example: 'Sample linkToFrontendGitRepository',
    description: 'linkToFrontendGitRepository value',
      })
    @IsOptional()
      @IsString()
    linkToFrontendGitRepository?: string;
    
  @ApiProperty({
        example: 'Sample linkToSprints',
    description: 'linkToSprints value',
      })
    @IsOptional()
      @IsString()
    linkToSprints?: string;
    
  @ApiProperty({
        example: 'Sample linkToProjectManagementTool',
    description: 'linkToProjectManagementTool value',
      })
    @IsOptional()
      @IsString()
    linkToProjectManagementTool?: string;
    
  @ApiProperty({
        example: 'Sample linkToProjectTechnicalDocumentation',
    description: 'linkToProjectTechnicalDocumentation value',
      })
    @IsOptional()
      @IsString()
    linkToProjectTechnicalDocumentation?: string;
    
  @ApiProperty({
        example: 'Sample linkToCloudComputingFrontendProvider',
    description: 'linkToCloudComputingFrontendProvider value',
      })
    @IsOptional()
      @IsString()
    linkToCloudComputingFrontendProvider?: string;
    
  @ApiProperty({
        example: 'Sample linkToCloudComputingBackendProvider',
    description: 'linkToCloudComputingBackendProvider value',
      })
    @IsOptional()
      @IsString()
    linkToCloudComputingBackendProvider?: string;
    
  @ApiProperty({
        example: 'Sample linkToCloudComputingDatabaseProvider',
    description: 'linkToCloudComputingDatabaseProvider value',
      })
    @IsOptional()
      @IsString()
    linkToCloudComputingDatabaseProvider?: string;
    
  @ApiProperty({
        example: 'Sample linkToCloudComputingStorageProvider',
    description: 'linkToCloudComputingStorageProvider value',
      })
    @IsOptional()
      @IsString()
    linkToCloudComputingStorageProvider?: string;
    
  @ApiProperty({
        example: 'Sample linkToCloudComputingMonitoringProvider',
    description: 'linkToCloudComputingMonitoringProvider value',
      })
    @IsOptional()
      @IsString()
    linkToCloudComputingMonitoringProvider?: string;
    
  @ApiProperty({
        example: 'Sample linkToCloudComputingDeploymentProvider',
    description: 'linkToCloudComputingDeploymentProvider value',
      })
    @IsOptional()
      @IsString()
    linkToCloudComputingDeploymentProvider?: string;
    
  @ApiProperty({
        example: 'Sample linkToUsersAndPasswords',
    description: 'linkToUsersAndPasswords value',
      })
    @IsOptional()
      @IsString()
    linkToUsersAndPasswords?: string;
  


  @ApiProperty({
    example: '2024-01-15T10:30:00Z',
    description: 'Data de criação',
  })
  @IsOptional()
  @IsDateString()
  createdAt?: string;

  @ApiProperty({
    example: '2024-01-15T10:30:00Z',
    description: 'Data de atualização',
  })
  @IsOptional()
  @IsDateString()
  updatedAt?: string;

  @ApiProperty({
    example: 'workspace123',
    description: 'ID do workspace'
  })
  @IsOptional()
  @IsString()
  workspaceId?: string;

  @ApiProperty({
    example: 'user123',
    description: 'ID do usuário criador'
  })
  @IsOptional()
  @IsString()
  createdBy?: string;

  @ApiProperty({
        type: [ProjectsPerson],
        description: 'projectsPeople array',
  })
  @IsOptional()
    @ValidateNested({ each: true })
  @Type(() => ProjectsPerson)
  projectsPeople?: ProjectsPerson[];
    @ApiProperty({
        type: [ProjectsCompany],
        description: 'projectsCompanies array',
  })
  @IsOptional()
    @ValidateNested({ each: true })
  @Type(() => ProjectsCompany)
  projectsCompanies?: ProjectsCompany[];
    @ApiProperty({
        type: [ProjectsFile],
        description: 'projectsFiles array',
  })
  @IsOptional()
    @ValidateNested({ each: true })
  @Type(() => ProjectsFile)
  projectsFiles?: ProjectsFile[];
    @ApiProperty({
        type: [String],
    example: ['item1', 'item2', 'item3'],
        description: 'projectsModules array',
  })
  @IsOptional()
    @IsArray()
  @IsString({ each: true })
  projectsModules?: string[];
    @ApiProperty({
        type: [ProjectsBusinessRule],
        description: 'projectsBusinessRules array',
  })
  @IsOptional()
    @ValidateNested({ each: true })
  @Type(() => ProjectsBusinessRule)
  projectsBusinessRules?: ProjectsBusinessRule[];
  
  constructor(data: Partial<Projects>) {
    Object.assign(this, data);
  }
}