import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";


import { Types } from 'mongoose';

// import { Projects } from '../../projects/models/projects.model';

// import { ProjectModules } from '../../project-modules/models/project-modules.model';

// import { People } from '../../people/models/people.model';

// import { Companies } from '../../companies/models/companies.model';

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
export class ProjectStepsStatus {

  @ApiProperty({
        example: 'Sample stepStatus',
    description: 'stepStatus value',
      })
    @IsOptional()
      @IsString()
    stepStatus?: string;
  
  @ApiProperty({
        example: 'Sample stepStatusStartDate',
    description: 'stepStatusStartDate value',
      })
    @IsOptional()
      @IsString()
    stepStatusStartDate?: string;
  
  @ApiProperty({
        example: 'Sample stepStatusEndDate',
    description: 'stepStatusEndDate value',
      })
    @IsOptional()
      @IsString()
    stepStatusEndDate?: string;
  
  @ApiProperty({
        example: 'Sample stepStatusResponsiblePersonId',
    description: 'stepStatusResponsiblePersonId value',
      })
    @IsOptional()
      @IsString()
    stepStatusResponsiblePersonId?: any;
    @ApiProperty({
    description: 'stepStatusResponsiblePerson related data',
    required: false,
  })
  @IsOptional()
  stepStatusResponsiblePerson?: any;
  
  @ApiProperty({
        example: 'Sample stepStatusResponsibleCompanyId',
    description: 'stepStatusResponsibleCompanyId value',
      })
    @IsOptional()
      @IsString()
    stepStatusResponsibleCompanyId?: any;
    @ApiProperty({
    description: 'stepStatusResponsibleCompany related data',
    required: false,
  })
  @IsOptional()
  stepStatusResponsibleCompany?: any;
  
  @ApiProperty({
        example: 'Sample stepStatusCommments',
    description: 'stepStatusCommments value',
      })
    @IsOptional()
      @IsString()
    stepStatusCommments?: string;
  
  @ApiProperty({
        example: 'Sample projectStepsStatusesFileUrls',
    description: 'projectStepsStatusesFileUrls value',
      })
    @IsOptional()
      projectStepsStatusesFileUrls?: string[];
  }

export class ProjectSteps {
  
  @ApiProperty({
        example: 'Sample stepTitle',
    description: 'stepTitle value',
      })
    @IsNotEmpty()
      @IsString()
    stepTitle: string;
    
  @ApiProperty({
        example: 'Sample stepDescription',
    description: 'stepDescription value',
      })
    @IsOptional()
      @IsString()
    stepDescription?: string;
    
  @ApiProperty({
        example: 'Sample projectId',
    description: 'projectId value',
      })
    @IsNotEmpty()
      @IsString()
    projectId: any;
      
  @ApiProperty({
    description: 'project related data',
    required: false,
  })
  @IsOptional()
  project?: any;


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
        type: [String],
    example: ['item1', 'item2', 'item3'],
        description: 'projectsModules array',
  })
  @IsOptional()
    @IsArray()
  @IsString({ each: true })
  projectsModules?: string[];
    @ApiProperty({
        type: [ProjectStepsStatus],
        description: 'projectStepsStatuses array',
  })
  @IsOptional()
    @ValidateNested({ each: true })
  @Type(() => ProjectStepsStatus)
  projectStepsStatuses?: ProjectStepsStatus[];
  
  constructor(data: Partial<ProjectSteps>) {
    Object.assign(this, data);
  }
}