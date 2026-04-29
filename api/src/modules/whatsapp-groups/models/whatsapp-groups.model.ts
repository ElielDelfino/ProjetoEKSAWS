import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";


import { Types } from 'mongoose';

// import { People } from '../../people/models/people.model';


export class WhatsappGroups {
  
  @ApiProperty({
        example: 'Sample name',
    description: 'name value',
      })
    @IsNotEmpty()
      @IsString()
    name: string;
    
  @ApiProperty({
        example: 'Sample members',
    description: 'members value',
      })
    @IsNotEmpty()
      members: any[];
  
  @ApiProperty({
    description: 'membersData related data',
    required: false,
  })
  @IsOptional()
  membersData?: any[];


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


  constructor(data: Partial<WhatsappGroups>) {
    Object.assign(this, data);
  }
}