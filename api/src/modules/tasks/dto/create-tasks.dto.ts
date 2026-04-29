import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';

import { Types } from 'mongoose';




export class DeliveryDto {


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'dueDate should not be empty' })
 @IsString()
 dueDate: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 deliveryComment?: string;

}

export class ValidationDto {


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'validationDate should not be empty' })
 @IsString()
 validationDate: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 validationComment?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 fileUrlValidation?: string;

}

export class ApprovalDto {


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'approvalDate should not be empty' })
 @IsString()
 approvalDate: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 approvalComment?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 fileUrlApproval?: string;

}



export class CreateTasksDto {



@ApiProperty({ required: true })
@IsNotEmpty({ message: 'projectId should not be empty' })

@IsString()

projectId: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'title should not be empty' })

@IsString()

title: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

description?: string;





@ApiProperty({ required: true })
@IsNotEmpty({ message: 'priority should not be empty' })

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : value))
@Type(() => Number)
@IsNumber()

priority: number;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'complexity should not be empty' })

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : value))
@Type(() => Number)
@IsNumber()

complexity: number;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'status should not be empty' })

@IsString()

status: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

expectedDeliveryDate?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

startDate?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

developerId?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

validatorId?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

approverId?: string;



@ApiPropertyOptional({ type: [DeliveryDto] })
@IsOptional()
@IsArray()
@ValidateNested({ each: true })
@Type(() => DeliveryDto)
deliveries?: DeliveryDto[];



@ApiPropertyOptional({ type: [ValidationDto] })
@IsOptional()
@IsArray()
@ValidateNested({ each: true })
@Type(() => ValidationDto)
validations?: ValidationDto[];



@ApiPropertyOptional({ type: [ApprovalDto] })
@IsOptional()
@IsArray()
@ValidateNested({ each: true })
@Type(() => ApprovalDto)
approvals?: ApprovalDto[];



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