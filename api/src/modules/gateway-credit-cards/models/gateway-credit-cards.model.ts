import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";



export class GatewayCreditCards {
  
  @ApiProperty({
        example: 'Sample name',
    description: 'name value',
      })
    @IsNotEmpty()
      @IsString()
    name: string;
    
  @ApiProperty({
        example: 'Sample cardId',
    description: 'cardId value',
      })
    @IsNotEmpty()
      @IsString()
    cardId: string;
    
  @ApiProperty({
        example: 'Sample uniqueId',
    description: 'uniqueId value',
      })
    @IsNotEmpty()
      @IsString()
    uniqueId: string;
    
  @ApiProperty({
        example: 'Sample cardNickname',
    description: 'cardNickname value',
      })
    @IsNotEmpty()
      @IsString()
    cardNickname: string;
  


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


  constructor(data: Partial<GatewayCreditCards>) {
    Object.assign(this, data);
  }
}