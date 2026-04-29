import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";

import { UploadFile } from "../../../common/models";


import { Types } from 'mongoose';

// import { PayableReceivableAccounts } from '../../payable-receivable-accounts/models/payable-receivable-accounts.model';

// import { BankAccounts } from '../../bank-accounts/models/bank-accounts.model';


export class Finances {
  
  @ApiProperty({
        example: 'Sample financeType',
    description: 'financeType value',
      })
    @IsNotEmpty()
      @IsString()
    financeType: string;
    
  @ApiProperty({
        example: 'Sample payableReceivableAccountId',
    description: 'payableReceivableAccountId value',
      })
    @IsNotEmpty()
      @IsString()
    payableReceivableAccountId: any;
    
  @ApiProperty({
        example: 'Sample bankAccountId',
    description: 'bankAccountId value',
      })
    @IsNotEmpty()
      @IsString()
    bankAccountId: any;
    
  @ApiProperty({
        example: 'Sample paymentMethod',
    description: 'paymentMethod value',
      })
    @IsNotEmpty()
      @IsString()
    paymentMethod: string;
    
  @ApiProperty({
        example: 5,
    description: 'principalAmount number',
      })
    @IsNotEmpty()
      @IsNumber()
    principalAmount: number;
    
  @ApiProperty({
        example: 5,
    description: 'interestAmount number',
      })
    @IsOptional()
      @IsNumber()
    interestAmount?: number;
    
  @ApiProperty({
        example: 5,
    description: 'discountAmount number',
      })
    @IsOptional()
      @IsNumber()
    discountAmount?: number;
    
  @ApiProperty({
        example: 5,
    description: 'financeAmount number',
      })
    @IsNotEmpty()
      @IsNumber()
    financeAmount: number;
    
  @ApiProperty({
        example: 'Sample paymentDate',
    description: 'paymentDate value',
      })
    @IsNotEmpty()
      @IsString()
    paymentDate: string;
        
  @ApiProperty({
        example: 'Sample comment',
    description: 'comment value',
      })
    @IsOptional()
      @IsString()
    comment?: string;
  
  @ApiProperty({
    description: 'payableReceivableAccount related data',
    required: false,
  })
  @IsOptional()
  payableReceivableAccount?: any;
  @ApiProperty({
    description: 'bankAccount related data',
    required: false,
  })
  @IsOptional()
  bankAccount?: any;

  @ApiProperty({
    type: [UploadFile],
    description: 'invoiceFile files',
  })
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => UploadFile)
  invoiceFile?: UploadFile[];
  @ApiProperty({
    type: [UploadFile],
    description: 'receiptFile files',
  })
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => UploadFile)
  receiptFile?: UploadFile[];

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


  constructor(data: Partial<Finances>) {
    Object.assign(this, data);
  }
}