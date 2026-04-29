import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";

import { UploadFile } from "../../../common/models";


import { Types } from 'mongoose';

// import { Products } from '../../products/models/products.model';

// import { StockIns } from '../../stock-ins/models/stock-ins.model';

// import { People } from '../../people/models/people.model';


export class StockOuts {
  
  @ApiProperty({
        example: 'Sample productId',
    description: 'productId value',
      })
    @IsNotEmpty()
      @IsString()
    productId: any;
    
  @ApiProperty({
        example: 'Sample serialNumberId',
    description: 'serialNumberId value',
      })
    @IsOptional()
      @IsString()
    serialNumberId?: any;
    
  @ApiProperty({
        example: 5,
    description: 'inputQuantity number',
      })
    @IsOptional()
      @IsNumber()
    inputQuantity?: number;
    
  @ApiProperty({
        example: 'Sample stockOutType',
    description: 'stockOutType value',
      })
    @IsNotEmpty()
      @IsString()
    stockOutType: string;
    
  @ApiProperty({
        example: 'Sample stockDate',
    description: 'stockDate value',
      })
    @IsNotEmpty()
      @IsString()
    stockDate: string;
      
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
    description: 'product related data',
    required: false,
  })
  @IsOptional()
  product?: any;
  @ApiProperty({
    description: 'serialNumber related data',
    required: false,
  })
  @IsOptional()
  serialNumber?: any;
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


  constructor(data: Partial<StockOuts>) {
    Object.assign(this, data);
  }
}