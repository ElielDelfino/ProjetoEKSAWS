import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';

import { Types } from 'mongoose';




export class InvolvedDto {


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'involvedType should not be empty' })
 @IsString()
 involvedType: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 involvedPersonId?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 involvedCompanyId?: string;

}



export class CreateAppointmentsDto {



@ApiProperty({ required: false })
@IsOptional()

@IsString()

availabilityScheduleId?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

title?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

description?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

appointmentDate?: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'appointmentTime should not be empty' })

@IsString()

appointmentTime: string;



@ApiPropertyOptional({ type: [InvolvedDto] })
@IsOptional()
@IsArray()
@ValidateNested({ each: true })
@Type(() => InvolvedDto)
involved?: InvolvedDto[];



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