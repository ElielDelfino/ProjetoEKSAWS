import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';

import { Types } from 'mongoose';




export class CreateFinancesDto {



@ApiProperty({ required: true })
@IsNotEmpty({ message: 'financeType should not be empty' })

@IsString()

financeType: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'payableReceivableAccountId should not be empty' })

@IsString()

payableReceivableAccountId: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'bankAccountId should not be empty' })

@IsString()

bankAccountId: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'paymentMethod should not be empty' })

@IsString()

paymentMethod: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'principalAmount should not be empty' })

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : value))
@Type(() => Number)
@IsNumber()

principalAmount: number;




@ApiProperty({ required: false })
@IsOptional()

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : value))
@Type(() => Number)
@IsNumber()

interestAmount?: number;




@ApiProperty({ required: false })
@IsOptional()

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : value))
@Type(() => Number)
@IsNumber()

discountAmount?: number;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'financeAmount should not be empty' })

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : value))
@Type(() => Number)
@IsNumber()

financeAmount: number;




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