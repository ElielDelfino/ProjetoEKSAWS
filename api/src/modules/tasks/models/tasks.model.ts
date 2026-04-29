import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";

import { UploadFile } from "../../../common/models";


import { Types } from 'mongoose';

// import { Projects } from '../../projects/models/projects.model';

// import { Profiles } from '../../profiles/models/profiles.model';

export class Delivery {

  @ApiProperty({
        example: 'Sample dueDate',
    description: 'dueDate value',
      })
    @IsNotEmpty()
      @IsString()
    dueDate: string;
  
  @ApiProperty({
        example: 'Sample deliveryComment',
    description: 'deliveryComment value',
      })
    @IsOptional()
      @IsString()
    deliveryComment?: string;
  }
export class Validation {

  @ApiProperty({
        example: 'Sample validationDate',
    description: 'validationDate value',
      })
    @IsNotEmpty()
      @IsString()
    validationDate: string;
  
  @ApiProperty({
        example: 'Sample validationComment',
    description: 'validationComment value',
      })
    @IsOptional()
      @IsString()
    validationComment?: string;
  
  @ApiProperty({
        example: 'Sample fileUrlValidation',
    description: 'fileUrlValidation value',
      })
    @IsOptional()
      @IsString()
    fileUrlValidation?: string;
  }
export class Approval {

  @ApiProperty({
        example: 'Sample approvalDate',
    description: 'approvalDate value',
      })
    @IsNotEmpty()
      @IsString()
    approvalDate: string;
  
  @ApiProperty({
        example: 'Sample approvalComment',
    description: 'approvalComment value',
      })
    @IsOptional()
      @IsString()
    approvalComment?: string;
  
  @ApiProperty({
        example: 'Sample fileUrlApproval',
    description: 'fileUrlApproval value',
      })
    @IsOptional()
      @IsString()
    fileUrlApproval?: string;
  }

export class Tasks {
  
  @ApiProperty({
        example: 'Sample projectId',
    description: 'projectId value',
      })
    @IsNotEmpty()
      @IsString()
    projectId: any;
    
  @ApiProperty({
        example: 'Sample title',
    description: 'title value',
      })
    @IsNotEmpty()
      @IsString()
    title: string;
    
  @ApiProperty({
        example: 'Sample description',
    description: 'description value',
      })
    @IsOptional()
      @IsString()
    description?: string;
      
  @ApiProperty({
        example: 5,
    description: 'priority number',
      })
    @IsNotEmpty()
      @IsNumber()
    priority: number;
    
  @ApiProperty({
        example: 5,
    description: 'complexity number',
      })
    @IsNotEmpty()
      @IsNumber()
    complexity: number;
    
  @ApiProperty({
        example: 'Sample status',
    description: 'status value',
      })
    @IsNotEmpty()
      @IsString()
    status: string;
    
  @ApiProperty({
        example: 'Sample expectedDeliveryDate',
    description: 'expectedDeliveryDate value',
      })
    @IsOptional()
      @IsString()
    expectedDeliveryDate?: string;
    
  @ApiProperty({
        example: 'Sample startDate',
    description: 'startDate value',
      })
    @IsOptional()
      @IsString()
    startDate?: string;
    
  @ApiProperty({
        example: 'Sample developerId',
    description: 'developerId value',
      })
    @IsOptional()
      @IsString()
    developerId?: any;
    
  @ApiProperty({
        example: 'Sample validatorId',
    description: 'validatorId value',
      })
    @IsOptional()
      @IsString()
    validatorId?: any;
    
  @ApiProperty({
        example: 'Sample approverId',
    description: 'approverId value',
      })
    @IsOptional()
      @IsString()
    approverId?: any;
        
  @ApiProperty({
    description: 'project related data',
    required: false,
  })
  @IsOptional()
  project?: any;
  @ApiProperty({
    description: 'developer related data',
    required: false,
  })
  @IsOptional()
  developer?: any;
  @ApiProperty({
    description: 'validator related data',
    required: false,
  })
  @IsOptional()
  validator?: any;
  @ApiProperty({
    description: 'approver related data',
    required: false,
  })
  @IsOptional()
  approver?: any;

  @ApiProperty({
    type: [UploadFile],
    description: 'fileUrl files',
  })
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => UploadFile)
  fileUrl?: UploadFile[];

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
        type: [Delivery],
        description: 'deliveries array',
  })
  @IsOptional()
    @ValidateNested({ each: true })
  @Type(() => Delivery)
  deliveries?: Delivery[];
    @ApiProperty({
        type: [Validation],
        description: 'validations array',
  })
  @IsOptional()
    @ValidateNested({ each: true })
  @Type(() => Validation)
  validations?: Validation[];
    @ApiProperty({
        type: [Approval],
        description: 'approvals array',
  })
  @IsOptional()
    @ValidateNested({ each: true })
  @Type(() => Approval)
  approvals?: Approval[];
  
  constructor(data: Partial<Tasks>) {
    Object.assign(this, data);
  }
}