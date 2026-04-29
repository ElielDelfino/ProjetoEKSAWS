import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";

import { UploadFile } from "../../../common/models";


import { Types } from 'mongoose';

// import { Products } from '../../products/models/products.model';

// import { WarehouseLocations } from '../../warehouse-locations/models/warehouse-locations.model';

// import { People } from '../../people/models/people.model';


export class StockIns {
  
  @ApiProperty({
        example: 'Sample productId',
    description: 'productId value',
      })
    @IsNotEmpty()
      @IsString()
    productId: any;
    
  @ApiProperty({
        example: 'Sample serialNumber',
    description: 'serialNumber value',
      })
    @IsOptional()
      @IsString()
    serialNumber?: string;
    
  @ApiProperty({
        example: 5,
    description: 'inputQuantity number',
      })
    @IsOptional()
      @IsNumber()
    inputQuantity?: number;
    
  @ApiProperty({
        example: 'Sample isPerishable',
    description: 'isPerishable value',
      })
    @IsOptional()
      isPerishable?: boolean;
    
  @ApiProperty({
        example: 'Sample expirationDate',
    description: 'expirationDate value',
      })
    @IsOptional()
      @IsString()
    expirationDate?: string;
    
  @ApiProperty({
        example: 'Sample stockInType',
    description: 'stockInType value',
      })
    @IsNotEmpty()
      @IsString()
    stockInType: string;
    
  @ApiProperty({
        example: 5,
    description: 'unitCost number',
      })
    @IsOptional()
      @IsNumber()
    unitCost?: number;
    
  @ApiProperty({
        example: 'Sample warehouseLocation',
    description: 'warehouseLocation value',
      })
    @IsOptional()
      @IsString()
    warehouseLocation?: any;
    
  @ApiProperty({
        example: 'Sample itemStatus',
    description: 'itemStatus value',
      })
    @IsNotEmpty()
      @IsString()
    itemStatus: string;
    
  @ApiProperty({
        example: 'Sample batchIdentifier',
    description: 'batchIdentifier value',
      })
    @IsOptional()
      @IsString()
    batchIdentifier?: string;
    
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
    description: 'warehouseLocationDetail related data',
    required: false,
  })
  @IsOptional()
  warehouseLocationDetail?: any;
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


  constructor(data: Partial<StockIns>) {
    Object.assign(this, data);
  }
}