import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";


import { Types } from 'mongoose';

// import { Customers } from '../../customers/models/customers.model';

// import { Products } from '../../products/models/products.model';

export class CartsProduct {

  @ApiProperty({
        example: 'Sample productId',
    description: 'productId value',
      })
    @IsNotEmpty()
      @IsString()
    productId: any;
    @ApiProperty({
    description: 'product related data',
    required: false,
  })
  @IsOptional()
  product?: any;
  
  @ApiProperty({
        example: 5,
    description: 'productQuantity number',
      })
    @IsNotEmpty()
      @IsNumber()
    productQuantity: number;
  
  @ApiProperty({
        example: 5,
    description: 'productDiscount number',
      })
    @IsOptional()
      @IsNumber()
    productDiscount?: number;
  }

export class Carts {
  
  @ApiProperty({
        example: 'Sample customerId',
    description: 'customerId value',
      })
    @IsNotEmpty()
      @IsString()
    customerId: any;
    
  @ApiProperty({
    description: 'customer related data',
    required: false,
  })
  @IsOptional()
  customer?: any;


  @ApiProperty({
    example: '2024-01-15T10:30:00Z',
    description: 'Data de criação',
  })
  @IsOptional()
  @IsDateString()
  createdAt?: string;

  @ApiProperty({
    example: '2024-01-15T10:30:00Z',
    description: 'Data de atualização',
  })
  @IsOptional()
  @IsDateString()
  updatedAt?: string;

  @ApiProperty({
    example: 'workspace123',
    description: 'ID do workspace'
  })
  @IsOptional()
  @IsString()
  workspaceId?: string;

  @ApiProperty({
    example: 'user123',
    description: 'ID do usuário criador'
  })
  @IsOptional()
  @IsString()
  createdBy?: string;

  @ApiProperty({
        type: [CartsProduct],
        description: 'cartsProducts array',
  })
  @IsOptional()
    @ValidateNested({ each: true })
  @Type(() => CartsProduct)
  cartsProducts?: CartsProduct[];
  
  constructor(data: Partial<Carts>) {
    Object.assign(this, data);
  }
}