import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';

import { Types } from 'mongoose';




export class ProjectFormsElementDto {


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'formElementType should not be empty' })
 @IsString()
 formElementType: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 formElementName?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 formElementLabel?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 formElementTitle?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 formElementDataType?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 
 formElementIsRequired?: boolean;


 @ApiProperty({ required: false })
 @IsOptional()
 @Transform(({ value }) => {
   if (value === '' || value === null || value === undefined) return undefined;
   if (typeof value === 'string') return [];
   return Array.isArray(value) ? value : [];
 })
 @IsArray()
 formElementOptions?: any[];


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 formElementEndpoint?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @Transform(({ value }) => {
   if (value === '' || value === null || value === undefined) return undefined;
   if (typeof value === 'string') return [];
   return Array.isArray(value) ? value : [];
 })
 @IsArray()
 formElementLabelFields?: any[];


 @ApiProperty({ required: false })
 @IsOptional()
 @Transform(({ value }) => {
   if (value === '' || value === null || value === undefined) return undefined;
   if (typeof value === 'string') return [];
   return Array.isArray(value) ? value : [];
 })
 @IsArray()
 formElementParamsToFilters?: any[];


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 formElementParamType?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 formElementValueField?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 formElementRelatedEntity?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @Transform(({ value }) => {
   if (value === '' || value === null || value === undefined) return undefined;
   if (typeof value === 'string') return [];
   return Array.isArray(value) ? value : [];
 })
 @IsArray()
 formElementConditions?: any[];

}

export class BusinessRuleDto {


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 ruleDescription?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @Transform(({ value }) => {
   if (value === '' || value === null || value === undefined) return undefined;
   if (typeof value === 'string') return [];
   return Array.isArray(value) ? value : [];
 })
 @IsArray()
 businessRulesSubrules?: any[];

}



export class CreateProjectFormsDto {



@ApiProperty({ required: true })
@IsNotEmpty({ message: 'title should not be empty' })

@IsString()

title: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'identifier should not be empty' })

@IsString()

identifier: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

userStory?: string;



@ApiPropertyOptional({ type: [ProjectFormsElementDto] })
@IsOptional()
@IsArray()
@ValidateNested({ each: true })
@Type(() => ProjectFormsElementDto)
projectFormsElements?: ProjectFormsElementDto[];



@ApiPropertyOptional({ type: [BusinessRuleDto] })
@IsOptional()
@IsArray()
@ValidateNested({ each: true })
@Type(() => BusinessRuleDto)
businessRules?: BusinessRuleDto[];



 @ApiPropertyOptional({
   example: 'user123',
   description: 'ID do usuário criador (preenchido automaticamente pelo sistema)',
 })
 @IsOptional()
 @IsString()
 createdBy?: string;

 @ApiPropertyOptional({
   example: 'workspace123',
   description: 'ID do workspace (preenchido automaticamente pelo sistema)',
 })
 @IsOptional()
 @IsString()
 workspaceId?: string;
}