import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';

import { Types } from 'mongoose';




export class ProjectsModuleDto {


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 projectModuleId?: string;

}

export class ProjectStepsStatusDto {


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 stepStatus?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 stepStatusStartDate?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 stepStatusEndDate?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 stepStatusResponsiblePersonId?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 stepStatusResponsibleCompanyId?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 stepStatusCommments?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @Transform(({ value }) => {
   if (value === '' || value === null || value === undefined) return undefined;
   if (typeof value === 'string') return [];
   return Array.isArray(value) ? value : [];
 })
 @IsArray()
 projectStepsStatusesFileUrls?: string[];

}



export class CreateProjectStepsDto {



@ApiProperty({ required: true })
@IsNotEmpty({ message: 'stepTitle should not be empty' })

@IsString()

stepTitle: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

stepDescription?: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'projectId should not be empty' })

@IsString()

projectId: string;



@ApiPropertyOptional({ type: [ProjectsModuleDto] })
@IsOptional()
@IsArray()
@ValidateNested({ each: true })
@Type(() => ProjectsModuleDto)
projectsModules?: ProjectsModuleDto[];



@ApiPropertyOptional({ type: [ProjectStepsStatusDto] })
@IsOptional()
@IsArray()
@ValidateNested({ each: true })
@Type(() => ProjectStepsStatusDto)
projectStepsStatuses?: ProjectStepsStatusDto[];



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