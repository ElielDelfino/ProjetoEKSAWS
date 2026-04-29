import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";


import { Types } from 'mongoose';

// import { People } from '../../people/models/people.model';

// import { Finances } from '../../finances/models/finances.model';


export class Assets {
  
  @ApiProperty({
        example: 'Sample assetName',
    description: 'assetName value',
      })
    @IsNotEmpty()
      @IsString()
    assetName: string;
    
  @ApiProperty({
        example: 'Sample assetDescription',
    description: 'assetDescription value',
      })
    @IsOptional()
      @IsString()
    assetDescription?: string;
    
  @ApiProperty({
        example: 5,
    description: 'assetPurchaseValue number',
      })
    @IsNotEmpty()
      @IsNumber()
    assetPurchaseValue: number;
    
  @ApiProperty({
        example: 5,
    description: 'assetResidualValue number',
      })
    @IsOptional()
      @IsNumber()
    assetResidualValue?: number;
    
  @ApiProperty({
        example: 5,
    description: 'assetUsefulLife number',
      })
    @IsNotEmpty()
      @IsNumber()
    assetUsefulLife: number;
    
  @ApiProperty({
        example: 'Sample personId',
    description: 'personId value',
      })
    @IsOptional()
      @IsString()
    personId?: any;
    
  @ApiProperty({
        example: 'Sample assetDepreciationMethod',
    description: 'assetDepreciationMethod value',
      })
    @IsNotEmpty()
      @IsString()
    assetDepreciationMethod: string;
    
  @ApiProperty({
        example: 'Sample paymentDate',
    description: 'paymentDate value',
      })
    @IsNotEmpty()
      @IsString()
    paymentDate: string;
    
  @ApiProperty({
        example: 'Sample financeId',
    description: 'financeId value',
      })
    @IsOptional()
      @IsString()
    financeId?: any;
  
  @ApiProperty({
    description: 'person related data',
    required: false,
  })
  @IsOptional()
  person?: any;
  @ApiProperty({
    description: 'finance related data',
    required: false,
  })
  @IsOptional()
  finance?: any;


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


  constructor(data: Partial<Assets>) {
    Object.assign(this, data);
  }
}