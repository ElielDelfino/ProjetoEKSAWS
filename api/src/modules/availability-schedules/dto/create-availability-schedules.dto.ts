import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';

import { Types } from 'mongoose';




export class AvailableTimeDto {


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'dayOfWeek should not be empty' })
 @IsString()
 dayOfWeek: string;


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'startTime should not be empty' })
 @IsString()
 startTime: string;


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'endTime should not be empty' })
 @IsString()
 endTime: string;


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'duration should not be empty' })
 @Type(() => Number)
 @IsNumber()
 duration: number;

}

export class UnavailableDateDto {


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'date should not be empty' })
 @IsString()
 date: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 reason?: string;

}



export class CreateAvailabilitySchedulesDto {



@ApiProperty({ required: true })
@IsNotEmpty({ message: 'personId should not be empty' })

@IsString()

personId: string;



@ApiPropertyOptional({ type: [AvailableTimeDto] })
@IsOptional()
@IsArray()
@ValidateNested({ each: true })
@Type(() => AvailableTimeDto)
availableTimes?: AvailableTimeDto[];



@ApiPropertyOptional({ type: [UnavailableDateDto] })
@IsOptional()
@IsArray()
@ValidateNested({ each: true })
@Type(() => UnavailableDateDto)
unavailableDates?: UnavailableDateDto[];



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