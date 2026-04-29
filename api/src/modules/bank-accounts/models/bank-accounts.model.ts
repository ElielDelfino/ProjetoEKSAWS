import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";



export class BankAccounts {
  
  @ApiProperty({
        example: 'Sample accountName',
    description: 'accountName value',
      })
    @IsNotEmpty()
      @IsString()
    accountName: string;
    
  @ApiProperty({
        example: 'Sample bankName',
    description: 'bankName value',
      })
    @IsNotEmpty()
      @IsString()
    bankName: string;
    
  @ApiProperty({
        example: 'Sample accountType',
    description: 'accountType value',
      })
    @IsNotEmpty()
      @IsString()
    accountType: string;
    
  @ApiProperty({
        example: 'Sample agency',
    description: 'agency value',
      })
    @IsOptional()
      @IsString()
    agency?: string;
    
  @ApiProperty({
        example: 'Sample accountNumber',
    description: 'accountNumber value',
      })
    @IsOptional()
      @IsString()
    accountNumber?: string;
    
  @ApiProperty({
        example: 5,
    description: 'initialBalance number',
      })
    @IsNotEmpty()
      @IsNumber()
    initialBalance: number;
    
  @ApiProperty({
        example: 'Sample initialBalanceDate',
    description: 'initialBalanceDate value',
      })
    @IsNotEmpty()
      @IsString()
    initialBalanceDate: string;
    
  @ApiProperty({
        example: 'Sample isActive',
    description: 'isActive value',
      })
    @IsOptional()
      isActive?: boolean;
  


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


  constructor(data: Partial<BankAccounts>) {
    Object.assign(this, data);
  }
}