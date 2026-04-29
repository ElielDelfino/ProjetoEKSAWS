import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';




export class CreatePersonByAisDto {



@ApiProperty({ required: true })
@IsNotEmpty({ message: 'name should not be empty' })

@IsString()

name: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

email?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

phone?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

lid?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

uniqueId?: string;




@ApiProperty({ required: false })
@IsOptional()

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : new Date(value)))
@IsDate()

birthday?: Date;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

gender?: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'status should not be empty' })

@IsString()

status: string;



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