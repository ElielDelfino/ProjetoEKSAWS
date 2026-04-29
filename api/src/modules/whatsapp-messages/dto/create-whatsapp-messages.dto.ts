import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';

import { Types } from 'mongoose';




export class CreateWhatsappMessagesDto {



@ApiProperty({ required: true })
@IsNotEmpty({ message: 'type should not be empty' })

@IsString()

type: string;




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
people?: string[];




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'message should not be empty' })

@IsString()

message: string;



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