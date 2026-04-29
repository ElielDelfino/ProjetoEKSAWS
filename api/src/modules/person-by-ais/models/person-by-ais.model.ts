import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";



export class PersonByAis {
  
  @ApiProperty({
        example: 'Sample name',
    description: 'name value',
      })
    @IsNotEmpty()
      @IsString()
    name: string;
    
  @ApiProperty({
        example: 'Sample email',
    description: 'email value',
      })
    @IsOptional()
      @IsString()
    email?: string;
    
  @ApiProperty({
        example: 'Sample phone',
    description: 'phone value',
      })
    @IsOptional()
      @IsString()
    phone?: string;
    
  @ApiProperty({
        example: 'Sample lid',
    description: 'lid value',
      })
    @IsOptional()
      @IsString()
    lid?: string;
    
  @ApiProperty({
        example: 'Sample uniqueId',
    description: 'uniqueId value',
      })
    @IsOptional()
      @IsString()
    uniqueId?: string;
    
  @ApiProperty({
        example: '2024-01-15',
    description: 'birthday date',
      })
    @IsOptional()
      @IsDateString()
    birthday?: Date;
    
  @ApiProperty({
        example: 'Sample gender',
    description: 'gender value',
      })
    @IsOptional()
      @IsString()
    gender?: string;
    
  @ApiProperty({
        example: 'Sample status',
    description: 'status value',
      })
    @IsNotEmpty()
      @IsString()
    status: string;
  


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


  constructor(data: Partial<PersonByAis>) {
    Object.assign(this, data);
  }
}