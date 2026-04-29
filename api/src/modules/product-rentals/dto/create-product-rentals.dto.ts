import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';

import { Types } from 'mongoose';




export class ProductsWithSerialNumberDto {


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'productWithSerialNumberId should not be empty' })
 @IsString()
 productWithSerialNumberId: string;


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'productWithSerialNumberPrice should not be empty' })
 @Type(() => Number)
 @IsNumber()
 productWithSerialNumberPrice: number;


 @ApiProperty({ required: false })
 @IsOptional()
 @Type(() => Number)
 @IsNumber()
 productWithSerialNumberDiscount?: number;


 @ApiProperty({ required: false })
 @IsOptional()
 @Type(() => Number)
 @IsNumber()
 productWithSerialNumberInterest?: number;


 @ApiProperty({ required: false })
 @IsOptional()
 @Type(() => Number)
 @IsNumber()
 productWithSerialNumberOtherAddition?: number;


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'productWithSerialNumberSubtotal should not be empty' })
 @Type(() => Number)
 @IsNumber()
 productWithSerialNumberSubtotal: number;


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'productWithSerialNumberPrevisionReturnDate should not be empty' })
 @IsString()
 productWithSerialNumberPrevisionReturnDate: string;


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'productWithSerialNumberReturnDate should not be empty' })
 @IsString()
 productWithSerialNumberReturnDate: string;


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'productWithSerialNumberPaymentDate should not be empty' })
 @IsString()
 productWithSerialNumberPaymentDate: string;

}

export class ProductDto {


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 productId?: string;


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'inputQuantity should not be empty' })
 @Type(() => Number)
 @IsNumber()
 inputQuantity: number;


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'price should not be empty' })
 @Type(() => Number)
 @IsNumber()
 price: number;


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'discount should not be empty' })
 @Type(() => Number)
 @IsNumber()
 discount: number;


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'interest should not be empty' })
 @Type(() => Number)
 @IsNumber()
 interest: number;


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'otherAddition should not be empty' })
 @Type(() => Number)
 @IsNumber()
 otherAddition: number;


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'subtotal should not be empty' })
 @Type(() => Number)
 @IsNumber()
 subtotal: number;


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'previsionReturnDate should not be empty' })
 @IsString()
 previsionReturnDate: string;


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'returnDate should not be empty' })
 @IsString()
 returnDate: string;


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'paymentDate should not be empty' })
 @IsString()
 paymentDate: string;

}



export class CreateProductRentalsDto {



@ApiProperty({ required: false })
@IsOptional()

@IsString()

customerPersonId?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

customerCompanyId?: string;



@ApiPropertyOptional({ type: [ProductsWithSerialNumberDto] })
@IsOptional()
@IsArray()
@ValidateNested({ each: true })
@Type(() => ProductsWithSerialNumberDto)
productsWithSerialNumber?: ProductsWithSerialNumberDto[];



@ApiPropertyOptional({ type: [ProductDto] })
@IsOptional()
@IsArray()
@ValidateNested({ each: true })
@Type(() => ProductDto)
products?: ProductDto[];




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'responsibleId should not be empty' })

@IsString()

responsibleId: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

observation?: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'total should not be empty' })

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : value))
@Type(() => Number)
@IsNumber()

total: number;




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