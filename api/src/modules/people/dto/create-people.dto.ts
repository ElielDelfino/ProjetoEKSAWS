import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';




export class CreatePeopleDto {



@ApiProperty({ required: true })
@IsNotEmpty({ message: 'country should not be empty' })

@IsString()

country: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

cpf?: string;





@ApiProperty({ required: true })
@IsNotEmpty({ message: 'name should not be empty' })

@IsString()

name: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

gender?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

birthday?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

maritalStatus?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

phoneOneDdi?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

phoneOne?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

emailOne?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

mainAddressZipCode?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

mainAddressStreet?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

mainAddressNumber?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

mainAddressDistrict?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

mainAddressComplement?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

mainAddressCity?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

mainAddressState?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

mainAddressLatitude?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

mainAddressLongitude?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

otherAddressZipCode?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

otherAddressStreet?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

otherAddressNumber?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

otherAddressDistrict?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

otherAddressComplement?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

otherAddressCity?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

otherAddressState?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

otherAddressLatitude?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

otherAddressLongitude?: string;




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

rg?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

rgIssueDate?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

rgExpiryDate?: string;





@ApiProperty({ required: false })
@IsOptional()

@IsString()

passport?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

passportIssueDate?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

passportExpiryDate?: string;






@ApiProperty({ required: false })
@IsOptional()

@IsString()

nickname?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

personDescription?: string;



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