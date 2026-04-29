import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";


import { Types } from 'mongoose';

// import { Companies } from '../../companies/models/companies.model';


export class CrmCompanies {
  
  @ApiProperty({
        example: 'Sample companyId',
    description: 'companyId value',
      })
    @IsNotEmpty()
      @IsString()
    companyId: any;
    
  @ApiProperty({
        example: 'Sample status',
    description: 'status value',
      })
    @IsNotEmpty()
      @IsString()
    status: string;
  
  @ApiProperty({
    description: 'company related data',
    required: false,
  })
  @IsOptional()
  company?: any;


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


  constructor(data: Partial<CrmCompanies>) {
    Object.assign(this, data);
  }
}