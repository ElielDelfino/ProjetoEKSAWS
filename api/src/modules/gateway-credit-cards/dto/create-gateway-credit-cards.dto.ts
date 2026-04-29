import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';




export class CreateGatewayCreditCardsDto {



@ApiProperty({ required: true })
@IsNotEmpty({ message: 'name should not be empty' })

@IsString()

name: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'cardId should not be empty' })

@IsString()

cardId: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'uniqueId should not be empty' })

@IsString()

uniqueId: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'cardNickname should not be empty' })

@IsString()

cardNickname: string;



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