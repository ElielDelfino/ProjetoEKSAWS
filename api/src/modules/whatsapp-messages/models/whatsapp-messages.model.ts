import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";


import { Types } from 'mongoose';

// import { People } from '../../people/models/people.model';


export class WhatsappMessages {
  
  @ApiProperty({
        example: 'Sample type',
    description: 'type value',
      })
    @IsNotEmpty()
      @IsString()
    type: string;
    
  @ApiProperty({
        example: 'Sample people',
    description: 'people value',
      })
    @IsOptional()
      people?: any[];
    
  @ApiProperty({
        example: 'Sample message',
    description: 'message value',
      })
    @IsNotEmpty()
      @IsString()
    message: string;
  
  @ApiProperty({
    description: 'peopleData related data',
    required: false,
  })
  @IsOptional()
  peopleData?: any[];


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


  constructor(data: Partial<WhatsappMessages>) {
    Object.assign(this, data);
  }
}