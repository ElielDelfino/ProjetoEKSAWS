import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';




export class CreateWhatsappChatHistoriesDto {



@ApiProperty({ required: true })
@IsNotEmpty({ message: 'lid should not be empty' })

@IsString()

lid: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'jid should not be empty' })

@IsString()

jid: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'role should not be empty' })

@IsString()

role: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

content?: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'rawParts should not be empty' })

@IsString()

rawParts: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'timestamp should not be empty' })

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : new Date(value)))
@IsDate()

timestamp: Date;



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