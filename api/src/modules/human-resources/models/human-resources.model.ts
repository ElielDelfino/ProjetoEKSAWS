import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";


import { Types } from 'mongoose';

// import { People } from '../../people/models/people.model';

// import { Jobs } from '../../jobs/models/jobs.model';

// import { JobsPositions } from '../../jobs-positions/models/jobs-positions.model';

// import { Skills } from '../../skills/models/skills.model';


export class HumanResources {
  
  @ApiProperty({
        example: 'Sample personId',
    description: 'personId value',
      })
    @IsNotEmpty()
      @IsString()
    personId: any;
    
  @ApiProperty({
        example: 'Sample jobId',
    description: 'jobId value',
      })
    @IsNotEmpty()
      @IsString()
    jobId: any;
    
  @ApiProperty({
        example: 'Sample jobPositionId',
    description: 'jobPositionId value',
      })
    @IsNotEmpty()
      @IsString()
    jobPositionId: any;
    
  @ApiProperty({
        example: 'Sample admissionDate',
    description: 'admissionDate value',
      })
    @IsNotEmpty()
      @IsString()
    admissionDate: string;
    
  @ApiProperty({
        example: 'Sample humanResourceSkillsId',
    description: 'humanResourceSkillsId value',
      })
    @IsOptional()
      humanResourceSkillsId?: any[];
  
  @ApiProperty({
    description: 'person related data',
    required: false,
  })
  @IsOptional()
  person?: any;
  @ApiProperty({
    description: 'job related data',
    required: false,
  })
  @IsOptional()
  job?: any;
  @ApiProperty({
    description: 'jobPosition related data',
    required: false,
  })
  @IsOptional()
  jobPosition?: any;
  @ApiProperty({
    description: 'humanResourceSkills related data',
    required: false,
  })
  @IsOptional()
  humanResourceSkills?: any[];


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


  constructor(data: Partial<HumanResources>) {
    Object.assign(this, data);
  }
}