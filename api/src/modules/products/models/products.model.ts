import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";

import { UploadFile } from "../../../common/models";


import { Types } from 'mongoose';

// import { NcmSections } from '../../ncm-sections/models/ncm-sections.model';

// import { NcmPositions } from '../../ncm-positions/models/ncm-positions.model';

// import { NcmSubpositions } from '../../ncm-subpositions/models/ncm-subpositions.model';

// import { NcmItems } from '../../ncm-items/models/ncm-items.model';

// import { NcmSubitems } from '../../ncm-subitems/models/ncm-subitems.model';

// import { Companies } from '../../companies/models/companies.model';

// import { Tags } from '../../tags/models/tags.model';

export class ProductsInput {

  @ApiProperty({
        example: 'Sample productInputId',
    description: 'productInputId value',
      })
    @IsNotEmpty()
      @IsString()
    productInputId: any;
    @ApiProperty({
    description: 'productInput related data',
    required: false,
  })
  @IsOptional()
  productInput?: any;
  
  @ApiProperty({
        example: 5,
    description: 'inputQuantity number',
      })
    @IsOptional()
      @IsNumber()
    inputQuantity?: number;
  
  @ApiProperty({
        example: 'Sample inputComment',
    description: 'inputComment value',
      })
    @IsOptional()
      @IsString()
    inputComment?: string;
  }
export class OthersProperty {

  @ApiProperty({
        example: 'Sample otherProperty',
    description: 'otherProperty value',
      })
    @IsNotEmpty()
      @IsString()
    otherProperty: string;
  
  @ApiProperty({
        example: 5,
    description: 'otherValue number',
      })
    @IsNotEmpty()
      @IsNumber()
    otherValue: number;
  }

export class Products {
  
  @ApiProperty({
        example: 'Sample name',
    description: 'name value',
      })
    @IsNotEmpty()
      @IsString()
    name: string;
    
  @ApiProperty({
        example: 'Sample ncmSectionId',
    description: 'ncmSectionId value',
      })
    @IsOptional()
      @IsString()
    ncmSectionId?: any;
    
  @ApiProperty({
        example: 'Sample ncmPositionId',
    description: 'ncmPositionId value',
      })
    @IsOptional()
      @IsString()
    ncmPositionId?: any;
    
  @ApiProperty({
        example: 'Sample ncmSubPositionId',
    description: 'ncmSubPositionId value',
      })
    @IsOptional()
      @IsString()
    ncmSubPositionId?: any;
    
  @ApiProperty({
        example: 'Sample ncmItemId',
    description: 'ncmItemId value',
      })
    @IsOptional()
      @IsString()
    ncmItemId?: any;
    
  @ApiProperty({
        example: 'Sample ncmSubItemId',
    description: 'ncmSubItemId value',
      })
    @IsOptional()
      @IsString()
    ncmSubItemId?: any;
    
  @ApiProperty({
        example: 'Sample saleMeasure',
    description: 'saleMeasure value',
      })
    @IsNotEmpty()
      @IsString()
    saleMeasure: string;
      
  @ApiProperty({
        example: 'Sample description',
    description: 'description value',
      })
    @IsOptional()
      @IsString()
    description?: string;
    
  @ApiProperty({
        example: 'Sample companyId',
    description: 'companyId value',
      })
    @IsNotEmpty()
      @IsString()
    companyId: any;
    
  @ApiProperty({
        example: 'Sample productModel',
    description: 'productModel value',
      })
    @IsOptional()
      @IsString()
    productModel?: string;
    
  @ApiProperty({
        example: 'Sample ean13',
    description: 'ean13 value',
      })
    @IsOptional()
      @IsString()
    ean13?: string;
    
  @ApiProperty({
        example: 'Sample ean14',
    description: 'ean14 value',
      })
    @IsOptional()
      @IsString()
    ean14?: string;
    
  @ApiProperty({
        example: 'Sample productsTags',
    description: 'productsTags value',
      })
    @IsOptional()
      productsTags?: any[];
    
  @ApiProperty({
        example: 5,
    description: 'centimeterWidth number',
      })
    @IsOptional()
      @IsNumber()
    centimeterWidth?: number;
    
  @ApiProperty({
        example: 5,
    description: 'centimeterHeight number',
      })
    @IsOptional()
      @IsNumber()
    centimeterHeight?: number;
    
  @ApiProperty({
        example: 5,
    description: 'centimeterLength number',
      })
    @IsOptional()
      @IsNumber()
    centimeterLength?: number;
    
  @ApiProperty({
        example: 5,
    description: 'gramWeight number',
      })
    @IsOptional()
      @IsNumber()
    gramWeight?: number;
      
  @ApiProperty({
    description: 'ncmSection related data',
    required: false,
  })
  @IsOptional()
  ncmSection?: any;
  @ApiProperty({
    description: 'ncmPosition related data',
    required: false,
  })
  @IsOptional()
  ncmPosition?: any;
  @ApiProperty({
    description: 'ncmSubPosition related data',
    required: false,
  })
  @IsOptional()
  ncmSubPosition?: any;
  @ApiProperty({
    description: 'ncmItem related data',
    required: false,
  })
  @IsOptional()
  ncmItem?: any;
  @ApiProperty({
    description: 'ncmSubItem related data',
    required: false,
  })
  @IsOptional()
  ncmSubItem?: any;
  @ApiProperty({
    description: 'company related data',
    required: false,
  })
  @IsOptional()
  company?: any;
  @ApiProperty({
    description: 'productsTagsData related data',
    required: false,
  })
  @IsOptional()
  productsTagsData?: any[];

  @ApiProperty({
    type: [UploadFile],
    description: 'productFileUrls files',
  })
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => UploadFile)
  productFileUrls?: UploadFile[];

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
        type: [ProductsInput],
        description: 'productsInputs array',
  })
  @IsOptional()
    @ValidateNested({ each: true })
  @Type(() => ProductsInput)
  productsInputs?: ProductsInput[];
    @ApiProperty({
        type: [OthersProperty],
        description: 'othersProperties array',
  })
  @IsOptional()
    @ValidateNested({ each: true })
  @Type(() => OthersProperty)
  othersProperties?: OthersProperty[];
  
  constructor(data: Partial<Products>) {
    Object.assign(this, data);
  }
}