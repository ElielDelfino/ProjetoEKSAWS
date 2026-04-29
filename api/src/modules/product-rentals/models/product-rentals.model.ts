import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";

import { UploadFile } from "../../../common/models";


import { Types } from 'mongoose';

// import { People } from '../../people/models/people.model';

// import { Companies } from '../../companies/models/companies.model';

// import { Profiles } from '../../profiles/models/profiles.model';

// import { StockIns } from '../../stock-ins/models/stock-ins.model';

// import { ProductRentalSettings } from '../../product-rental-settings/models/product-rental-settings.model';

export class ProductsWithSerialNumber {

  @ApiProperty({
        example: 'Sample productWithSerialNumberId',
    description: 'productWithSerialNumberId value',
      })
    @IsNotEmpty()
      @IsString()
    productWithSerialNumberId: any;
    @ApiProperty({
    description: 'productWithSerialNumber related data',
    required: false,
  })
  @IsOptional()
  productWithSerialNumber?: any;
  
  @ApiProperty({
        example: 5,
    description: 'productWithSerialNumberPrice number',
      })
    @IsNotEmpty()
      @IsNumber()
    productWithSerialNumberPrice: number;
  
  @ApiProperty({
        example: 5,
    description: 'productWithSerialNumberDiscount number',
      })
    @IsOptional()
      @IsNumber()
    productWithSerialNumberDiscount?: number;
  
  @ApiProperty({
        example: 5,
    description: 'productWithSerialNumberInterest number',
      })
    @IsOptional()
      @IsNumber()
    productWithSerialNumberInterest?: number;
  
  @ApiProperty({
        example: 5,
    description: 'productWithSerialNumberOtherAddition number',
      })
    @IsOptional()
      @IsNumber()
    productWithSerialNumberOtherAddition?: number;
  
  @ApiProperty({
        example: 5,
    description: 'productWithSerialNumberSubtotal number',
      })
    @IsNotEmpty()
      @IsNumber()
    productWithSerialNumberSubtotal: number;
  
  @ApiProperty({
        example: 'Sample productWithSerialNumberPrevisionReturnDate',
    description: 'productWithSerialNumberPrevisionReturnDate value',
      })
    @IsNotEmpty()
      @IsString()
    productWithSerialNumberPrevisionReturnDate: string;
  
  @ApiProperty({
        example: 'Sample productWithSerialNumberReturnDate',
    description: 'productWithSerialNumberReturnDate value',
      })
    @IsNotEmpty()
      @IsString()
    productWithSerialNumberReturnDate: string;
  
  @ApiProperty({
        example: 'Sample productWithSerialNumberPaymentDate',
    description: 'productWithSerialNumberPaymentDate value',
      })
    @IsNotEmpty()
      @IsString()
    productWithSerialNumberPaymentDate: string;
  }
export class Product {

  @ApiProperty({
        example: 'Sample productId',
    description: 'productId value',
      })
    @IsOptional()
      @IsString()
    productId?: any;
    @ApiProperty({
    description: 'product related data',
    required: false,
  })
  @IsOptional()
  product?: any;
  
  @ApiProperty({
        example: 5,
    description: 'inputQuantity number',
      })
    @IsNotEmpty()
      @IsNumber()
    inputQuantity: number;
  
  @ApiProperty({
        example: 5,
    description: 'price number',
      })
    @IsNotEmpty()
      @IsNumber()
    price: number;
  
  @ApiProperty({
        example: 5,
    description: 'discount number',
      })
    @IsNotEmpty()
      @IsNumber()
    discount: number;
  
  @ApiProperty({
        example: 5,
    description: 'interest number',
      })
    @IsNotEmpty()
      @IsNumber()
    interest: number;
  
  @ApiProperty({
        example: 5,
    description: 'otherAddition number',
      })
    @IsNotEmpty()
      @IsNumber()
    otherAddition: number;
  
  @ApiProperty({
        example: 5,
    description: 'subtotal number',
      })
    @IsNotEmpty()
      @IsNumber()
    subtotal: number;
  
  @ApiProperty({
        example: 'Sample previsionReturnDate',
    description: 'previsionReturnDate value',
      })
    @IsNotEmpty()
      @IsString()
    previsionReturnDate: string;
  
  @ApiProperty({
        example: 'Sample returnDate',
    description: 'returnDate value',
      })
    @IsNotEmpty()
      @IsString()
    returnDate: string;
  
  @ApiProperty({
        example: 'Sample paymentDate',
    description: 'paymentDate value',
      })
    @IsNotEmpty()
      @IsString()
    paymentDate: string;
  }

export class ProductRentals {
  
  @ApiProperty({
        example: 'Sample customerPersonId',
    description: 'customerPersonId value',
      })
    @IsOptional()
      @IsString()
    customerPersonId?: any;
    
  @ApiProperty({
        example: 'Sample customerCompanyId',
    description: 'customerCompanyId value',
      })
    @IsOptional()
      @IsString()
    customerCompanyId?: any;
        
  @ApiProperty({
        example: 'Sample responsibleId',
    description: 'responsibleId value',
      })
    @IsNotEmpty()
      @IsString()
    responsibleId: any;
    
  @ApiProperty({
        example: 'Sample observation',
    description: 'observation value',
      })
    @IsOptional()
      @IsString()
    observation?: string;
    
  @ApiProperty({
        example: 5,
    description: 'total number',
      })
    @IsNotEmpty()
      @IsNumber()
    total: number;
    
  @ApiProperty({
    description: 'customerPerson related data',
    required: false,
  })
  @IsOptional()
  customerPerson?: any;
  @ApiProperty({
    description: 'customerCompany related data',
    required: false,
  })
  @IsOptional()
  customerCompany?: any;
  @ApiProperty({
    description: 'responsible related data',
    required: false,
  })
  @IsOptional()
  responsible?: any;

  @ApiProperty({
    type: [UploadFile],
    description: 'invoiceUrl files',
  })
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => UploadFile)
  invoiceUrl?: UploadFile[];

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
        type: [ProductsWithSerialNumber],
        description: 'productsWithSerialNumber array',
  })
  @IsOptional()
    @ValidateNested({ each: true })
  @Type(() => ProductsWithSerialNumber)
  productsWithSerialNumber?: ProductsWithSerialNumber[];
    @ApiProperty({
        type: [Product],
        description: 'products array',
  })
  @IsOptional()
    @ValidateNested({ each: true })
  @Type(() => Product)
  products?: Product[];
  
  constructor(data: Partial<ProductRentals>) {
    Object.assign(this, data);
  }
}