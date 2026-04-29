import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";


import { Types } from 'mongoose';

// import { People } from '../../people/models/people.model';


export class CrmPeople {
  
  @ApiProperty({
        example: 'Sample personId',
    description: 'personId value',
      })
    @IsNotEmpty()
      @IsString()
    personId: any;
    
  @ApiProperty({
        example: 'Sample status',
    description: 'status value',
      })
    @IsNotEmpty()
      @IsString()
    status: string;
  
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


  constructor(data: Partial<CrmPeople>) {
    Object.assign(this, data);
  }
}