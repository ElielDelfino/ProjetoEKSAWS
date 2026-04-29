import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";

import { UploadFile } from "../../../common/models";



export class People {
  
  @ApiProperty({
        example: 'Sample country',
    description: 'country value',
      })
    @IsNotEmpty()
      @IsString()
    country: string;
    
  @ApiProperty({
        example: 'Sample cpf',
    description: 'cpf value',
      })
    @IsOptional()
      @IsString()
    cpf?: string;
      
  @ApiProperty({
        example: 'Sample name',
    description: 'name value',
      })
    @IsNotEmpty()
      @IsString()
    name: string;
    
  @ApiProperty({
        example: 'Sample gender',
    description: 'gender value',
      })
    @IsOptional()
      @IsString()
    gender?: string;
    
  @ApiProperty({
        example: 'Sample birthday',
    description: 'birthday value',
      })
    @IsOptional()
      @IsString()
    birthday?: string;
    
  @ApiProperty({
        example: 'Sample maritalStatus',
    description: 'maritalStatus value',
      })
    @IsOptional()
      @IsString()
    maritalStatus?: string;
    
  @ApiProperty({
        example: 'Sample phoneOneDdi',
    description: 'phoneOneDdi value',
      })
    @IsOptional()
      @IsString()
    phoneOneDdi?: string;
    
  @ApiProperty({
        example: 'Sample phoneOne',
    description: 'phoneOne value',
      })
    @IsOptional()
      @IsString()
    phoneOne?: string;
    
  @ApiProperty({
        example: 'Sample emailOne',
    description: 'emailOne value',
      })
    @IsOptional()
      @IsString()
    emailOne?: string;
    
  @ApiProperty({
        example: 'Sample mainAddressZipCode',
    description: 'mainAddressZipCode value',
      })
    @IsOptional()
      @IsString()
    mainAddressZipCode?: string;
    
  @ApiProperty({
        example: 'Sample mainAddressStreet',
    description: 'mainAddressStreet value',
      })
    @IsOptional()
      @IsString()
    mainAddressStreet?: string;
    
  @ApiProperty({
        example: 'Sample mainAddressNumber',
    description: 'mainAddressNumber value',
      })
    @IsOptional()
      @IsString()
    mainAddressNumber?: string;
    
  @ApiProperty({
        example: 'Sample mainAddressDistrict',
    description: 'mainAddressDistrict value',
      })
    @IsOptional()
      @IsString()
    mainAddressDistrict?: string;
    
  @ApiProperty({
        example: 'Sample mainAddressComplement',
    description: 'mainAddressComplement value',
      })
    @IsOptional()
      @IsString()
    mainAddressComplement?: string;
    
  @ApiProperty({
        example: 'Sample mainAddressCity',
    description: 'mainAddressCity value',
      })
    @IsOptional()
      @IsString()
    mainAddressCity?: string;
    
  @ApiProperty({
        example: 'Sample mainAddressState',
    description: 'mainAddressState value',
      })
    @IsOptional()
      @IsString()
    mainAddressState?: string;
    
  @ApiProperty({
        example: 'Sample mainAddressLatitude',
    description: 'mainAddressLatitude value',
      })
    @IsOptional()
      @IsString()
    mainAddressLatitude?: string;
    
  @ApiProperty({
        example: 'Sample mainAddressLongitude',
    description: 'mainAddressLongitude value',
      })
    @IsOptional()
      @IsString()
    mainAddressLongitude?: string;
    
  @ApiProperty({
        example: 'Sample otherAddressZipCode',
    description: 'otherAddressZipCode value',
      })
    @IsOptional()
      @IsString()
    otherAddressZipCode?: string;
    
  @ApiProperty({
        example: 'Sample otherAddressStreet',
    description: 'otherAddressStreet value',
      })
    @IsOptional()
      @IsString()
    otherAddressStreet?: string;
    
  @ApiProperty({
        example: 'Sample otherAddressNumber',
    description: 'otherAddressNumber value',
      })
    @IsOptional()
      @IsString()
    otherAddressNumber?: string;
    
  @ApiProperty({
        example: 'Sample otherAddressDistrict',
    description: 'otherAddressDistrict value',
      })
    @IsOptional()
      @IsString()
    otherAddressDistrict?: string;
    
  @ApiProperty({
        example: 'Sample otherAddressComplement',
    description: 'otherAddressComplement value',
      })
    @IsOptional()
      @IsString()
    otherAddressComplement?: string;
    
  @ApiProperty({
        example: 'Sample otherAddressCity',
    description: 'otherAddressCity value',
      })
    @IsOptional()
      @IsString()
    otherAddressCity?: string;
    
  @ApiProperty({
        example: 'Sample otherAddressState',
    description: 'otherAddressState value',
      })
    @IsOptional()
      @IsString()
    otherAddressState?: string;
    
  @ApiProperty({
        example: 'Sample otherAddressLatitude',
    description: 'otherAddressLatitude value',
      })
    @IsOptional()
      @IsString()
    otherAddressLatitude?: string;
    
  @ApiProperty({
        example: 'Sample otherAddressLongitude',
    description: 'otherAddressLongitude value',
      })
    @IsOptional()
      @IsString()
    otherAddressLongitude?: string;
    
  @ApiProperty({
        example: 'Sample phoneTwoDdi',
    description: 'phoneTwoDdi value',
      })
    @IsOptional()
      @IsString()
    phoneTwoDdi?: string;
    
  @ApiProperty({
        example: 'Sample phoneTwo',
    description: 'phoneTwo value',
      })
    @IsOptional()
      @IsString()
    phoneTwo?: string;
    
  @ApiProperty({
        example: 'Sample emailTwo',
    description: 'emailTwo value',
      })
    @IsOptional()
      @IsString()
    emailTwo?: string;
    
  @ApiProperty({
        example: 'Sample siteOne',
    description: 'siteOne value',
      })
    @IsOptional()
      @IsString()
    siteOne?: string;
    
  @ApiProperty({
        example: 'Sample siteTwo',
    description: 'siteTwo value',
      })
    @IsOptional()
      @IsString()
    siteTwo?: string;
    
  @ApiProperty({
        example: 'Sample linkedin',
    description: 'linkedin value',
      })
    @IsOptional()
      @IsString()
    linkedin?: string;
    
  @ApiProperty({
        example: 'Sample instagram',
    description: 'instagram value',
      })
    @IsOptional()
      @IsString()
    instagram?: string;
    
  @ApiProperty({
        example: 'Sample facebook',
    description: 'facebook value',
      })
    @IsOptional()
      @IsString()
    facebook?: string;
    
  @ApiProperty({
        example: 'Sample rg',
    description: 'rg value',
      })
    @IsOptional()
      @IsString()
    rg?: string;
    
  @ApiProperty({
        example: 'Sample rgIssueDate',
    description: 'rgIssueDate value',
      })
    @IsOptional()
      @IsString()
    rgIssueDate?: string;
    
  @ApiProperty({
        example: 'Sample rgExpiryDate',
    description: 'rgExpiryDate value',
      })
    @IsOptional()
      @IsString()
    rgExpiryDate?: string;
      
  @ApiProperty({
        example: 'Sample passport',
    description: 'passport value',
      })
    @IsOptional()
      @IsString()
    passport?: string;
    
  @ApiProperty({
        example: 'Sample passportIssueDate',
    description: 'passportIssueDate value',
      })
    @IsOptional()
      @IsString()
    passportIssueDate?: string;
    
  @ApiProperty({
        example: 'Sample passportExpiryDate',
    description: 'passportExpiryDate value',
      })
    @IsOptional()
      @IsString()
    passportExpiryDate?: string;
        
  @ApiProperty({
        example: 'Sample nickname',
    description: 'nickname value',
      })
    @IsOptional()
      @IsString()
    nickname?: string;
    
  @ApiProperty({
        example: 'Sample personDescription',
    description: 'personDescription value',
      })
    @IsOptional()
      @IsString()
    personDescription?: string;
  

  @ApiProperty({
    type: [UploadFile],
    description: 'cpfFile files',
  })
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => UploadFile)
  cpfFile?: UploadFile[];
  @ApiProperty({
    type: [UploadFile],
    description: 'rgFile files',
  })
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => UploadFile)
  rgFile?: UploadFile[];
  @ApiProperty({
    type: [UploadFile],
    description: 'passportFile files',
  })
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => UploadFile)
  passportFile?: UploadFile[];
  @ApiProperty({
    type: [UploadFile],
    description: 'pictureUrl files',
  })
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => UploadFile)
  pictureUrl?: UploadFile[];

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


  constructor(data: Partial<People>) {
    Object.assign(this, data);
  }
}