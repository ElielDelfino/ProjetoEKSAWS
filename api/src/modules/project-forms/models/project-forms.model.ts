import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";


import { Types } from 'mongoose';

export class ProjectFormsElement {

  @ApiProperty({
        example: 'Sample formElementType',
    description: 'formElementType value',
      })
    @IsNotEmpty()
      @IsString()
    formElementType: string;
  
  @ApiProperty({
        example: 'Sample formElementName',
    description: 'formElementName value',
      })
    @IsOptional()
      @IsString()
    formElementName?: string;
  
  @ApiProperty({
        example: 'Sample formElementLabel',
    description: 'formElementLabel value',
      })
    @IsOptional()
      @IsString()
    formElementLabel?: string;
  
  @ApiProperty({
        example: 'Sample formElementTitle',
    description: 'formElementTitle value',
      })
    @IsOptional()
      @IsString()
    formElementTitle?: string;
  
  @ApiProperty({
        example: 'Sample formElementDataType',
    description: 'formElementDataType value',
      })
    @IsOptional()
      @IsString()
    formElementDataType?: string;
  
  @ApiProperty({
        example: 'Sample formElementIsRequired',
    description: 'formElementIsRequired value',
      })
    @IsOptional()
      formElementIsRequired?: boolean;
  
  @ApiProperty({
        example: 'Sample formElementOptions',
    description: 'formElementOptions value',
      })
    @IsOptional()
      formElementOptions?: any[];
  
  @ApiProperty({
        example: 'Sample formElementEndpoint',
    description: 'formElementEndpoint value',
      })
    @IsOptional()
      @IsString()
    formElementEndpoint?: string;
  
  @ApiProperty({
        example: 'Sample formElementLabelFields',
    description: 'formElementLabelFields value',
      })
    @IsOptional()
      formElementLabelFields?: any[];
  
  @ApiProperty({
        example: 'Sample formElementParamsToFilters',
    description: 'formElementParamsToFilters value',
      })
    @IsOptional()
      formElementParamsToFilters?: any[];
  
  @ApiProperty({
        example: 'Sample formElementParamType',
    description: 'formElementParamType value',
      })
    @IsOptional()
      @IsString()
    formElementParamType?: string;
  
  @ApiProperty({
        example: 'Sample formElementValueField',
    description: 'formElementValueField value',
      })
    @IsOptional()
      @IsString()
    formElementValueField?: string;
  
  @ApiProperty({
        example: 'Sample formElementRelatedEntity',
    description: 'formElementRelatedEntity value',
      })
    @IsOptional()
      @IsString()
    formElementRelatedEntity?: string;
  
  @ApiProperty({
        example: 'Sample formElementConditions',
    description: 'formElementConditions value',
      })
    @IsOptional()
      formElementConditions?: any[];
  }
export class BusinessRule {

  @ApiProperty({
        example: 'Sample ruleDescription',
    description: 'ruleDescription value',
      })
    @IsOptional()
      @IsString()
    ruleDescription?: string;
  
  @ApiProperty({
        example: 'Sample businessRulesSubrules',
    description: 'businessRulesSubrules value',
      })
    @IsOptional()
      businessRulesSubrules?: any[];
  }

export class ProjectForms {
  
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
        example: 'Sample userStory',
    description: 'userStory value',
      })
    @IsOptional()
      @IsString()
    userStory?: string;
      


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
        type: [ProjectFormsElement],
        description: 'projectFormsElements array',
  })
  @IsOptional()
    @ValidateNested({ each: true })
  @Type(() => ProjectFormsElement)
  projectFormsElements?: ProjectFormsElement[];
    @ApiProperty({
        type: [BusinessRule],
        description: 'businessRules array',
  })
  @IsOptional()
    @ValidateNested({ each: true })
  @Type(() => BusinessRule)
  businessRules?: BusinessRule[];
  
  constructor(data: Partial<ProjectForms>) {
    Object.assign(this, data);
  }
}