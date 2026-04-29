import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';

import { Types } from 'mongoose';




export class CreateAssetsDto {



@ApiProperty({ required: true })
@IsNotEmpty({ message: 'assetName should not be empty' })

@IsString()

assetName: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

assetDescription?: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'assetPurchaseValue should not be empty' })

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : value))
@Type(() => Number)
@IsNumber()

assetPurchaseValue: number;




@ApiProperty({ required: false })
@IsOptional()

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : value))
@Type(() => Number)
@IsNumber()

assetResidualValue?: number;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'assetUsefulLife should not be empty' })

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : value))
@Type(() => Number)
@IsNumber()

assetUsefulLife: number;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

personId?: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'assetDepreciationMethod should not be empty' })

@IsString()

assetDepreciationMethod: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'paymentDate should not be empty' })

@IsString()

paymentDate: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

financeId?: string;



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