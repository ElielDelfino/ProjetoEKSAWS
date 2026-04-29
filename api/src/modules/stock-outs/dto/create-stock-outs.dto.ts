import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';

import { Types } from 'mongoose';




export class CreateStockOutsDto {



@ApiProperty({ required: true })
@IsNotEmpty({ message: 'productId should not be empty' })

@IsString()

productId: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

serialNumberId?: string;




@ApiProperty({ required: false })
@IsOptional()

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : value))
@Type(() => Number)
@IsNumber()

inputQuantity?: number;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'stockOutType should not be empty' })

@IsString()

stockOutType: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'stockDate should not be empty' })

@IsString()

stockDate: string;





@ApiProperty({ required: true })
@IsNotEmpty({ message: 'responsibleId should not be empty' })

@IsString()

responsibleId: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

observation?: string;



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