import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';




export class CreateServicesDto {



@ApiProperty({ required: true })
@IsNotEmpty({ message: 'name should not be empty' })

@IsString()

name: string;




@ApiProperty({ required: false })
@IsOptional()

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : value))
@Type(() => Number)
@IsNumber()

price?: number;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

serviceDescription?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

serviceContract?: string;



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