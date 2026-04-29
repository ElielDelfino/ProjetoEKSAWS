import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";


import { Types } from 'mongoose';

export class ListElement {

  @ApiProperty({
        example: 'Sample listElementLabel',
    description: 'listElementLabel value',
      })
    @IsOptional()
      @IsString()
    listElementLabel?: string;
  
  @ApiProperty({
        example: 'Sample listElementProperty',
    description: 'listElementProperty value',
      })
    @IsOptional()
      @IsString()
    listElementProperty?: string;
  
  @ApiProperty({
        example: 'Sample listElementType',
    description: 'listElementType value',
      })
    @IsOptional()
      @IsString()
    listElementType?: string;
  
  @ApiProperty({
        example: 'Sample listElementDataType',
    description: 'listElementDataType value',
      })
    @IsOptional()
      @IsString()
    listElementDataType?: string;
  
  @ApiProperty({
        example: 'Sample listElementIsHtml',
    description: 'listElementIsHtml value',
      })
    @IsOptional()
      listElementIsHtml?: boolean;
  
  @ApiProperty({
        example: 'Sample listElementIsLink',
    description: 'listElementIsLink value',
      })
    @IsOptional()
      listElementIsLink?: boolean;
  
  @ApiProperty({
        example: 'Sample listElementIsTimestamp',
    description: 'listElementIsTimestamp value',
      })
    @IsOptional()
      listElementIsTimestamp?: boolean;
  
  @ApiProperty({
        example: 'Sample listElementIsMultiple',
    description: 'listElementIsMultiple value',
      })
    @IsOptional()
      listElementIsMultiple?: boolean;
  
  @ApiProperty({
        example: 'Sample listElementIsExpansible',
    description: 'listElementIsExpansible value',
      })
    @IsOptional()
      listElementIsExpansible?: boolean;
  
  @ApiProperty({
        example: 'Sample listElementCallToActionLink',
    description: 'listElementCallToActionLink value',
      })
    @IsOptional()
      @IsString()
    listElementCallToActionLink?: string;
  
  @ApiProperty({
        example: 'Sample listElementCallToActionUsePropertyAsQuery',
    description: 'listElementCallToActionUsePropertyAsQuery value',
      })
    @IsOptional()
      listElementCallToActionUsePropertyAsQuery?: boolean;
  
  @ApiProperty({
        example: 'Sample listElementBusinessRules',
    description: 'listElementBusinessRules value',
      })
    @IsOptional()
      listElementBusinessRules?: any[];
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

export class ProjectLists {
  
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
        type: [ListElement],
        description: 'listElements array',
  })
  @IsOptional()
    @ValidateNested({ each: true })
  @Type(() => ListElement)
  listElements?: ListElement[];
    @ApiProperty({
        type: [BusinessRule],
        description: 'businessRules array',
  })
  @IsOptional()
    @ValidateNested({ each: true })
  @Type(() => BusinessRule)
  businessRules?: BusinessRule[];
  
  constructor(data: Partial<ProjectLists>) {
    Object.assign(this, data);
  }
}