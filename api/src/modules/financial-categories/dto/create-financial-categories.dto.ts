import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';

import { Types } from 'mongoose';




export class CreateFinancialCategoriesDto {



@ApiProperty({ required: true })
@IsNotEmpty({ message: 'name should not be empty' })

@IsString()

name: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'type should not be empty' })

@IsString()

type: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

code?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

parentCategoryId?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

description?: string;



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