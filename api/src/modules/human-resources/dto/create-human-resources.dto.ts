import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';

import { Types } from 'mongoose';




export class CreateHumanResourcesDto {



@ApiProperty({ required: true })
@IsNotEmpty({ message: 'personId should not be empty' })

@IsString()

personId: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'jobId should not be empty' })

@IsString()

jobId: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'jobPositionId should not be empty' })

@IsString()

jobPositionId: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'admissionDate should not be empty' })

@IsString()

admissionDate: string;




@ApiProperty({ required: false })
@IsOptional()
@Transform(({ value }) => {
   if (value === '' || value === null || value === undefined) return undefined;
   if (typeof value === 'string') return [];
   return Array.isArray(value) ? value : [];
 })
@IsArray()

@Transform(({ value }) => (Array.isArray(value) ? value : [value].filter(v => v)))
@IsString({ each: true })
humanResourceSkillsId?: string[];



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