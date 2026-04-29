import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';

import { Types } from 'mongoose';




export class CreateCompaniesDto {



@ApiProperty({ required: true })
@IsNotEmpty({ message: 'country should not be empty' })

@IsString()

country: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

cnpj?: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'name should not be empty' })

@IsString()

name: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

businessName?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

birthday?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

legalNature?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

stateRegistration?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

municipalRegistration?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

description?: string;





@ApiProperty({ required: false })
@IsOptional()
@Transform(({ value }) => {
   if (value === '' || value === null || value === undefined) return undefined;
   if (typeof value === 'string') return [];
   return Array.isArray(value) ? value : [];
 })
@IsArray()

@Transform(({ value }) => (Array.isArray(value) ? value : [value].filter(v => v)))
@IsString({ each: true })
companyPartnersId?: string[];




@ApiProperty({ required: false })
@IsOptional()

@IsString()

phoneOneDdi?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

phoneOne?: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'emailOne should not be empty' })

@IsString()

emailOne: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

addressOneZipCode?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

addressOneStreet?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

addressOneDistrict?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

addressOneNumber?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

addressOneComplement?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

addressOneCity?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

addressOneState?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

addressOneLatitude?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

addressOneLongitude?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

addressTwoZipCode?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

addressTwoStreet?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

addressTwoDistrict?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

addressTwoNumber?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

addressTwoComplement?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

addressTwoCity?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

addressTwoState?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

addressTwoLatitude?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

addressTwoLongitude?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

phoneTwoDdi?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

phoneTwo?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

emailTwo?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

siteOne?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

siteTwo?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

linkedin?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

instagram?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

facebook?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

lid?: string;



 @ApiPropertyOptional({
   example: 'user123',
   description: 'ID do usuário criador (preenchido automaticamente pelo sistema)',
 })
 @IsOptional()
 @IsString()
 createdBy?: string;

 @ApiPropertyOptional({
   example: 'workspace123',
   description: 'ID do workspace (preenchido automaticamente pelo sistema)',
 })
 @IsOptional()
 @IsString()
 workspaceId?: string;
}