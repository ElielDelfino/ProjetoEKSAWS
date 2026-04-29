import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";


import { Types } from 'mongoose';

// import { Suppliers } from '../../suppliers/models/suppliers.model';

// import { Products } from '../../products/models/products.model';

export class PriceCotationsProductCotation {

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

export class PriceCotations {
  
  @ApiProperty({
        example: 'Sample orderDescription',
    description: 'orderDescription value',
      })
    @IsNotEmpty()
      @IsString()
    orderDescription: string;
    
  @ApiProperty({
        example: 'Sample suppliers',
    description: 'suppliers value',
      })
    @IsNotEmpty()
      suppliers: boolean;
    
  @ApiProperty({
        example: 'Sample supplierId',
    description: 'supplierId value',
      })
    @IsOptional()
      supplierId?: any[];
      
  @ApiProperty({
        example: 5,
    description: 'orderDate number',
      })
    @IsNotEmpty()
      @IsNumber()
    orderDate: number;
  
  @ApiProperty({
    description: 'supplier related data',
    required: false,
  })
  @IsOptional()
  supplier?: any[];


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
        type: [PriceCotationsProductCotation],
        description: 'priceCotationsProductCotations array',
  })
  @IsOptional()
    @ValidateNested({ each: true })
  @Type(() => PriceCotationsProductCotation)
  priceCotationsProductCotations?: PriceCotationsProductCotation[];
  
  constructor(data: Partial<PriceCotations>) {
    Object.assign(this, data);
  }
}