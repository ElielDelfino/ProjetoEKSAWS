import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";



export class WhatsappChatHistories {
  
  @ApiProperty({
        example: 'Sample lid',
    description: 'lid value',
      })
    @IsNotEmpty()
      @IsString()
    lid: string;
    
  @ApiProperty({
        example: 'Sample jid',
    description: 'jid value',
      })
    @IsNotEmpty()
      @IsString()
    jid: string;
    
  @ApiProperty({
        example: 'Sample role',
    description: 'role value',
      })
    @IsNotEmpty()
      @IsString()
    role: string;
    
  @ApiProperty({
        example: 'Sample content',
    description: 'content value',
      })
    @IsOptional()
      @IsString()
    content?: string;
    
  @ApiProperty({
        example: 'Sample rawParts',
    description: 'rawParts value',
      })
    @IsNotEmpty()
      @IsString()
    rawParts: string;
    
  @ApiProperty({
        example: '2024-01-15',
    description: 'timestamp date',
      })
    @IsNotEmpty()
      @IsDateString()
    timestamp: Date;
  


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


  constructor(data: Partial<WhatsappChatHistories>) {
    Object.assign(this, data);
  }
}