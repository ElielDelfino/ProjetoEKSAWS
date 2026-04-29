import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";


import { Types } from 'mongoose';


export class FinancialCategories {
  
  @ApiProperty({
        example: 'Sample name',
    description: 'name value',
      })
    @IsNotEmpty()
      @IsString()
    name: string;
    
  @ApiProperty({
        example: 'Sample type',
    description: 'type value',
      })
    @IsNotEmpty()
      @IsString()
    type: string;
    
  @ApiProperty({
        example: 'Sample code',
    description: 'code value',
      })
    @IsOptional()
      @IsString()
    code?: string;
    
  @ApiProperty({
        example: 'Sample parentCategoryId',
    description: 'parentCategoryId value',
      })
    @IsOptional()
      @IsString()
    parentCategoryId?: any;
    
  @ApiProperty({
        example: 'Sample description',
    description: 'description value',
      })
    @IsOptional()
      @IsString()
    description?: string;
  
  @ApiProperty({
    description: 'parentCategory related data',
    required: false,
  })
  @IsOptional()
  parentCategory?: any;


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


  constructor(data: Partial<FinancialCategories>) {
    Object.assign(this, data);
  }
}