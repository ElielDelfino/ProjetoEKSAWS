import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';




export class CreateBankAccountsDto {



@ApiProperty({ required: true })
@IsNotEmpty({ message: 'accountName should not be empty' })

@IsString()

accountName: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'bankName should not be empty' })

@IsString()

bankName: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'accountType should not be empty' })

@IsString()

accountType: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

agency?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

accountNumber?: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'initialBalance should not be empty' })

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : value))
@Type(() => Number)
@IsNumber()

initialBalance: number;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'initialBalanceDate should not be empty' })

@IsString()

initialBalanceDate: string;




@ApiProperty({ required: false })
@IsOptional()


isActive?: boolean;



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