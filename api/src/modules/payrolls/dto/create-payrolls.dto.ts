import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';

import { Types } from 'mongoose';




export class CreatePayrollsDto {



@ApiProperty({ required: true })
@IsNotEmpty({ message: 'personId should not be empty' })

@IsString()

personId: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'salary should not be empty' })

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : value))
@Type(() => Number)
@IsNumber()

salary: number;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'inssDiscount should not be empty' })

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : value))
@Type(() => Number)
@IsNumber()

inssDiscount: number;




@ApiProperty({ required: false })
@IsOptional()

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : value))
@Type(() => Number)
@IsNumber()

irDiscount?: number;




@ApiProperty({ required: false })
@IsOptional()

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : value))
@Type(() => Number)
@IsNumber()

paymentDiscount?: number;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'paymentDate should not be empty' })

@IsString()

paymentDate: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

comment?: string;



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