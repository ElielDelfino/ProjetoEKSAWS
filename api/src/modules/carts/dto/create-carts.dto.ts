import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';

import { Types } from 'mongoose';




export class CartsProductDto {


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



export class CreateCartsDto {



@ApiProperty({ required: true })
@IsNotEmpty({ message: 'customerId should not be empty' })

@IsString()

customerId: string;



@ApiPropertyOptional({ type: [CartsProductDto] })
@IsOptional()
@IsArray()
@ValidateNested({ each: true })
@Type(() => CartsProductDto)
cartsProducts?: CartsProductDto[];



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