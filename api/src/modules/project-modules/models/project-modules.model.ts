import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";


import { Types } from 'mongoose';

export class ProjectModulesBusinessRule {

  @ApiProperty({
        example: 'Sample ruleDescription',
    description: 'ruleDescription value',
      })
    @IsOptional()
      @IsString()
    ruleDescription?: string;
  
  @ApiProperty({
        example: 'Sample projectModulesBusinessRulesSubrules',
    description: 'projectModulesBusinessRulesSubrules value',
      })
    @IsOptional()
      projectModulesBusinessRulesSubrules?: any[];
  }

export class ProjectModules {
  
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
        example: 'Sample icon',
    description: 'icon value',
      })
    @IsOptional()
      @IsString()
    icon?: string;
    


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
        type: [ProjectModulesBusinessRule],
        description: 'projectModulesBusinessRules array',
  })
  @IsOptional()
    @ValidateNested({ each: true })
  @Type(() => ProjectModulesBusinessRule)
  projectModulesBusinessRules?: ProjectModulesBusinessRule[];
  
  constructor(data: Partial<ProjectModules>) {
    Object.assign(this, data);
  }
}