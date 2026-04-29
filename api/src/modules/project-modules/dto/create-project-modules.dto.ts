import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';

import { Types } from 'mongoose';




export class ProjectModulesBusinessRuleDto {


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
 projectModulesBusinessRulesSubrules?: any[];

}



export class CreateProjectModulesDto {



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

icon?: string;



@ApiPropertyOptional({ type: [ProjectModulesBusinessRuleDto] })
@IsOptional()
@IsArray()
@ValidateNested({ each: true })
@Type(() => ProjectModulesBusinessRuleDto)
projectModulesBusinessRules?: ProjectModulesBusinessRuleDto[];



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