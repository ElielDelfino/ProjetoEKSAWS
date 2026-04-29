import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';

import { Types } from 'mongoose';




export class CreatePayableReceivableAccountsDto {



@ApiProperty({ required: true })
@IsNotEmpty({ message: 'name should not be empty' })

@IsString()

name: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'type should not be empty' })

@IsString()

type: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'status should not be empty' })

@IsString()

status: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'financialCategoryId should not be empty' })

@IsString()

financialCategoryId: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'clientSupplierType should not be empty' })

@IsString()

clientSupplierType: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

personId?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

companyId?: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'accountAmount should not be empty' })

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : value))
@Type(() => Number)
@IsNumber()

accountAmount: number;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'accountDescription should not be empty' })

@IsString()

accountDescription: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'dueDate should not be empty' })

@IsString()

dueDate: string;




@ApiProperty({ required: false })
@IsOptional()


isRecurring?: boolean;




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