import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";

import { UploadFile } from "../../../common/models";


import { Types } from 'mongoose';

// import { People } from '../../people/models/people.model';


export class Companies {
  
  @ApiProperty({
        example: 'Sample country',
    description: 'country value',
      })
    @IsNotEmpty()
      @IsString()
    country: string;
    
  @ApiProperty({
        example: 'Sample cnpj',
    description: 'cnpj value',
      })
    @IsOptional()
      @IsString()
    cnpj?: string;
    
  @ApiProperty({
        example: 'Sample name',
    description: 'name value',
      })
    @IsNotEmpty()
      @IsString()
    name: string;
    
  @ApiProperty({
        example: 'Sample businessName',
    description: 'businessName value',
      })
    @IsOptional()
      @IsString()
    businessName?: string;
    
  @ApiProperty({
        example: 'Sample birthday',
    description: 'birthday value',
      })
    @IsOptional()
      @IsString()
    birthday?: string;
    
  @ApiProperty({
        example: 'Sample legalNature',
    description: 'legalNature value',
      })
    @IsOptional()
      @IsString()
    legalNature?: string;
    
  @ApiProperty({
        example: 'Sample stateRegistration',
    description: 'stateRegistration value',
      })
    @IsOptional()
      @IsString()
    stateRegistration?: string;
    
  @ApiProperty({
        example: 'Sample municipalRegistration',
    description: 'municipalRegistration value',
      })
    @IsOptional()
      @IsString()
    municipalRegistration?: string;
    
  @ApiProperty({
        example: 'Sample description',
    description: 'description value',
      })
    @IsOptional()
      @IsString()
    description?: string;
      
  @ApiProperty({
        example: 'Sample companyPartnersId',
    description: 'companyPartnersId value',
      })
    @IsOptional()
      companyPartnersId?: any[];
    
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
    @IsNotEmpty()
      @IsString()
    emailOne: string;
    
  @ApiProperty({
        example: 'Sample addressOneZipCode',
    description: 'addressOneZipCode value',
      })
    @IsOptional()
      @IsString()
    addressOneZipCode?: string;
    
  @ApiProperty({
        example: 'Sample addressOneStreet',
    description: 'addressOneStreet value',
      })
    @IsOptional()
      @IsString()
    addressOneStreet?: string;
    
  @ApiProperty({
        example: 'Sample addressOneDistrict',
    description: 'addressOneDistrict value',
      })
    @IsOptional()
      @IsString()
    addressOneDistrict?: string;
    
  @ApiProperty({
        example: 'Sample addressOneNumber',
    description: 'addressOneNumber value',
      })
    @IsOptional()
      @IsString()
    addressOneNumber?: string;
    
  @ApiProperty({
        example: 'Sample addressOneComplement',
    description: 'addressOneComplement value',
      })
    @IsOptional()
      @IsString()
    addressOneComplement?: string;
    
  @ApiProperty({
        example: 'Sample addressOneCity',
    description: 'addressOneCity value',
      })
    @IsOptional()
      @IsString()
    addressOneCity?: string;
    
  @ApiProperty({
        example: 'Sample addressOneState',
    description: 'addressOneState value',
      })
    @IsOptional()
      @IsString()
    addressOneState?: string;
    
  @ApiProperty({
        example: 'Sample addressOneLatitude',
    description: 'addressOneLatitude value',
      })
    @IsOptional()
      @IsString()
    addressOneLatitude?: string;
    
  @ApiProperty({
        example: 'Sample addressOneLongitude',
    description: 'addressOneLongitude value',
      })
    @IsOptional()
      @IsString()
    addressOneLongitude?: string;
    
  @ApiProperty({
        example: 'Sample addressTwoZipCode',
    description: 'addressTwoZipCode value',
      })
    @IsOptional()
      @IsString()
    addressTwoZipCode?: string;
    
  @ApiProperty({
        example: 'Sample addressTwoStreet',
    description: 'addressTwoStreet value',
      })
    @IsOptional()
      @IsString()
    addressTwoStreet?: string;
    
  @ApiProperty({
        example: 'Sample addressTwoDistrict',
    description: 'addressTwoDistrict value',
      })
    @IsOptional()
      @IsString()
    addressTwoDistrict?: string;
    
  @ApiProperty({
        example: 'Sample addressTwoNumber',
    description: 'addressTwoNumber value',
      })
    @IsOptional()
      @IsString()
    addressTwoNumber?: string;
    
  @ApiProperty({
        example: 'Sample addressTwoComplement',
    description: 'addressTwoComplement value',
      })
    @IsOptional()
      @IsString()
    addressTwoComplement?: string;
    
  @ApiProperty({
        example: 'Sample addressTwoCity',
    description: 'addressTwoCity value',
      })
    @IsOptional()
      @IsString()
    addressTwoCity?: string;
    
  @ApiProperty({
        example: 'Sample addressTwoState',
    description: 'addressTwoState value',
      })
    @IsOptional()
      @IsString()
    addressTwoState?: string;
    
  @ApiProperty({
        example: 'Sample addressTwoLatitude',
    description: 'addressTwoLatitude value',
      })
    @IsOptional()
      @IsString()
    addressTwoLatitude?: string;
    
  @ApiProperty({
        example: 'Sample addressTwoLongitude',
    description: 'addressTwoLongitude value',
      })
    @IsOptional()
      @IsString()
    addressTwoLongitude?: string;
    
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
        example: 'Sample lid',
    description: 'lid value',
      })
    @IsOptional()
      @IsString()
    lid?: string;
  
  @ApiProperty({
    description: 'companyPartners related data',
    required: false,
  })
  @IsOptional()
  companyPartners?: any[];

  @ApiProperty({
    type: [UploadFile],
    description: 'logo files',
  })
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => UploadFile)
  logo?: UploadFile[];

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


  constructor(data: Partial<Companies>) {
    Object.assign(this, data);
  }
}