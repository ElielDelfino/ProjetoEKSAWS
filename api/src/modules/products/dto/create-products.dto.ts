import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';

import { Types } from 'mongoose';




export class ProductsInputDto {


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'productInputId should not be empty' })
 @IsString()
 productInputId: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @Type(() => Number)
 @IsNumber()
 inputQuantity?: number;


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 inputComment?: string;

}

export class OthersPropertyDto {


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'otherProperty should not be empty' })
 @IsString()
 otherProperty: string;


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'otherValue should not be empty' })
 @Type(() => Number)
 @IsNumber()
 otherValue: number;

}



export class CreateProductsDto {



@ApiProperty({ required: true })
@IsNotEmpty({ message: 'name should not be empty' })

@IsString()

name: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

ncmSectionId?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

ncmPositionId?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

ncmSubPositionId?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

ncmItemId?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

ncmSubItemId?: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'saleMeasure should not be empty' })

@IsString()

saleMeasure: string;





@ApiProperty({ required: false })
@IsOptional()

@IsString()

description?: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'companyId should not be empty' })

@IsString()

companyId: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

productModel?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

ean13?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

ean14?: string;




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
productsTags?: string[];




@ApiProperty({ required: false })
@IsOptional()

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : value))
@Type(() => Number)
@IsNumber()

centimeterWidth?: number;




@ApiProperty({ required: false })
@IsOptional()

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : value))
@Type(() => Number)
@IsNumber()

centimeterHeight?: number;




@ApiProperty({ required: false })
@IsOptional()

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : value))
@Type(() => Number)
@IsNumber()

centimeterLength?: number;




@ApiProperty({ required: false })
@IsOptional()

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : value))
@Type(() => Number)
@IsNumber()

gramWeight?: number;



@ApiPropertyOptional({ type: [ProductsInputDto] })
@IsOptional()
@IsArray()
@ValidateNested({ each: true })
@Type(() => ProductsInputDto)
productsInputs?: ProductsInputDto[];



@ApiPropertyOptional({ type: [OthersPropertyDto] })
@IsOptional()
@IsArray()
@ValidateNested({ each: true })
@Type(() => OthersPropertyDto)
othersProperties?: OthersPropertyDto[];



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