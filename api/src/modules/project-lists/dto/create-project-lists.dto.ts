import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';

import { Types } from 'mongoose';




export class ListElementDto {


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 listElementLabel?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 listElementProperty?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 listElementType?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 listElementDataType?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 
 listElementIsHtml?: boolean;


 @ApiProperty({ required: false })
 @IsOptional()
 
 listElementIsLink?: boolean;


 @ApiProperty({ required: false })
 @IsOptional()
 
 listElementIsTimestamp?: boolean;


 @ApiProperty({ required: false })
 @IsOptional()
 
 listElementIsMultiple?: boolean;


 @ApiProperty({ required: false })
 @IsOptional()
 
 listElementIsExpansible?: boolean;


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 listElementCallToActionLink?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 
 listElementCallToActionUsePropertyAsQuery?: boolean;


 @ApiProperty({ required: false })
 @IsOptional()
 @Transform(({ value }) => {
   if (value === '' || value === null || value === undefined) return undefined;
   if (typeof value === 'string') return [];
   return Array.isArray(value) ? value : [];
 })
 @IsArray()
 listElementBusinessRules?: any[];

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



export class CreateProjectListsDto {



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



@ApiPropertyOptional({ type: [ListElementDto] })
@IsOptional()
@IsArray()
@ValidateNested({ each: true })
@Type(() => ListElementDto)
listElements?: ListElementDto[];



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