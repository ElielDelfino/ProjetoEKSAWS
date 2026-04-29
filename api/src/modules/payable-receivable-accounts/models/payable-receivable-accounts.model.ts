import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";


import { Types } from 'mongoose';

// import { FinancialCategories } from '../../financial-categories/models/financial-categories.model';

// import { People } from '../../people/models/people.model';

// import { Companies } from '../../companies/models/companies.model';


export class PayableReceivableAccounts {
  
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
        example: 'Sample status',
    description: 'status value',
      })
    @IsNotEmpty()
      @IsString()
    status: string;
    
  @ApiProperty({
        example: 'Sample financialCategoryId',
    description: 'financialCategoryId value',
      })
    @IsNotEmpty()
      @IsString()
    financialCategoryId: any;
    
  @ApiProperty({
        example: 'Sample clientSupplierType',
    description: 'clientSupplierType value',
      })
    @IsNotEmpty()
      @IsString()
    clientSupplierType: string;
    
  @ApiProperty({
        example: 'Sample personId',
    description: 'personId value',
      })
    @IsOptional()
      @IsString()
    personId?: any;
    
  @ApiProperty({
        example: 'Sample companyId',
    description: 'companyId value',
      })
    @IsOptional()
      @IsString()
    companyId?: any;
    
  @ApiProperty({
        example: 5,
    description: 'accountAmount number',
      })
    @IsNotEmpty()
      @IsNumber()
    accountAmount: number;
    
  @ApiProperty({
        example: 'Sample accountDescription',
    description: 'accountDescription value',
      })
    @IsNotEmpty()
      @IsString()
    accountDescription: string;
    
  @ApiProperty({
        example: 'Sample dueDate',
    description: 'dueDate value',
      })
    @IsNotEmpty()
      @IsString()
    dueDate: string;
    
  @ApiProperty({
        example: 'Sample isRecurring',
    description: 'isRecurring value',
      })
    @IsOptional()
      isRecurring?: boolean;
    
  @ApiProperty({
        example: 'Sample comment',
    description: 'comment value',
      })
    @IsOptional()
      @IsString()
    comment?: string;
  
  @ApiProperty({
    description: 'financialCategory related data',
    required: false,
  })
  @IsOptional()
  financialCategory?: any;
  @ApiProperty({
    description: 'person related data',
    required: false,
  })
  @IsOptional()
  person?: any;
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


  constructor(data: Partial<PayableReceivableAccounts>) {
    Object.assign(this, data);
  }
}