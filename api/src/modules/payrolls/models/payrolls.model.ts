import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";


import { Types } from 'mongoose';

// import { People } from '../../people/models/people.model';


export class Payrolls {
  
  @ApiProperty({
        example: 'Sample personId',
    description: 'personId value',
      })
    @IsNotEmpty()
      @IsString()
    personId: any;
    
  @ApiProperty({
        example: 5,
    description: 'salary number',
      })
    @IsNotEmpty()
      @IsNumber()
    salary: number;
    
  @ApiProperty({
        example: 5,
    description: 'inssDiscount number',
      })
    @IsNotEmpty()
      @IsNumber()
    inssDiscount: number;
    
  @ApiProperty({
        example: 5,
    description: 'irDiscount number',
      })
    @IsOptional()
      @IsNumber()
    irDiscount?: number;
    
  @ApiProperty({
        example: 5,
    description: 'paymentDiscount number',
      })
    @IsOptional()
      @IsNumber()
    paymentDiscount?: number;
    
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
    description: 'person related data',
    required: false,
  })
  @IsOptional()
  person?: any;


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


  constructor(data: Partial<Payrolls>) {
    Object.assign(this, data);
  }
}