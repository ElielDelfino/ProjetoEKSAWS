import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';

import { Types } from 'mongoose';




export class PriceCotationsProductCotationDto {


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'productId should not be empty' })
 @IsString()
 productId: string;


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'productQuantity should not be empty' })
 @Type(() => Number)
 @IsNumber()
 productQuantity: number;


 @ApiProperty({ required: false })
 @IsOptional()
 @Type(() => Number)
 @IsNumber()
 productDiscount?: number;

}



export class CreatePriceCotationsDto {



@ApiProperty({ required: true })
@IsNotEmpty({ message: 'orderDescription should not be empty' })

@IsString()

orderDescription: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'suppliers should not be empty' })


suppliers: boolean;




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
supplierId?: string[];



@ApiPropertyOptional({ type: [PriceCotationsProductCotationDto] })
@IsOptional()
@IsArray()
@ValidateNested({ each: true })
@Type(() => PriceCotationsProductCotationDto)
priceCotationsProductCotations?: PriceCotationsProductCotationDto[];




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'orderDate should not be empty' })

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : value))
@Type(() => Number)
@IsNumber()

orderDate: number;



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