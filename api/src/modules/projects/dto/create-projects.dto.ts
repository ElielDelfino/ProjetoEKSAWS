import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsArray, IsNumber, IsDate, ValidateNested } from 'class-validator';
import { Type, Transform } from 'class-transformer';

import { Types } from 'mongoose';




export class ProjectsPersonDto {


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 personId?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @Transform(({ value }) => {
   if (value === '' || value === null || value === undefined) return undefined;
   if (typeof value === 'string') return [];
   return Array.isArray(value) ? value : [];
 })
 @IsArray()
 projectsPeopleRelationships?: string[];

}

export class ProjectsCompanyDto {


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 companyId?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @Transform(({ value }) => {
   if (value === '' || value === null || value === undefined) return undefined;
   if (typeof value === 'string') return [];
   return Array.isArray(value) ? value : [];
 })
 @IsArray()
 projectsCompaniesRelationships?: string[];

}

export class ProjectsFileDto {


 @ApiProperty({ required: true })
 @IsNotEmpty({ message: 'fileName should not be empty' })
 @IsString()
 fileName: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 fileDescription?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 fileUrl?: string;

}

export class ProjectsModuleDto {


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 projectModuleId?: string;

}

export class ProjectsBusinessRuleDto {


 @ApiProperty({ required: false })
 @IsOptional()
 @IsString()
 ruleDescription?: string;


 @ApiProperty({ required: false })
 @IsOptional()
 @Transform(({ value }) => {
   if (value === '' || value === null || value === undefined) return undefined;
   if (typeof value === 'string') return [];
   return Array.isArray(value) ? value : [];
 })
 @IsArray()
 projectsBusinessRulesSubrules?: any[];

}



export class CreateProjectsDto {



@ApiProperty({ required: true })
@IsNotEmpty({ message: 'title should not be empty' })

@IsString()

title: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'identifier should not be empty' })

@IsString()

identifier: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

description?: string;




@ApiProperty({ required: true })
@IsNotEmpty({ message: 'projectsTypes should not be empty' })
@Transform(({ value }) => {
   if (value === '' || value === null || value === undefined) return undefined;
   if (typeof value === 'string') return [];
   return Array.isArray(value) ? value : [];
 })
@IsArray()

@Transform(({ value }) => (Array.isArray(value) ? value : [value].filter(v => v)))
@IsString({ each: true })
projectsTypes: string[];



@ApiPropertyOptional({ type: [ProjectsPersonDto] })
@IsOptional()
@IsArray()
@ValidateNested({ each: true })
@Type(() => ProjectsPersonDto)
projectsPeople?: ProjectsPersonDto[];



@ApiPropertyOptional({ type: [ProjectsCompanyDto] })
@IsOptional()
@IsArray()
@ValidateNested({ each: true })
@Type(() => ProjectsCompanyDto)
projectsCompanies?: ProjectsCompanyDto[];




@ApiProperty({ required: false })
@IsOptional()

@IsString()

businessValue?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

targetMarket?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

benchmarkings?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

legalIssues?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

ethicalIssues?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

afterSales?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

monetization?: string;



@ApiPropertyOptional({ type: [ProjectsFileDto] })
@IsOptional()
@IsArray()
@ValidateNested({ each: true })
@Type(() => ProjectsFileDto)
projectsFiles?: ProjectsFileDto[];




@ApiProperty({ required: false })
@IsOptional()

@IsString()

flow?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

baseUrl?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

frontendFramework?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

frontendUiKit?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

backendFramework?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

provider?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

connectionString?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

databaseName?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

username?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

password?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

host?: string;




@ApiProperty({ required: false })
@IsOptional()

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : value))
@Type(() => Number)
@IsNumber()

port?: number;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

type?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

publicBucketName?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

privateBucketName?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

privateKey?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

smtpUser?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

smtpPass?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

smtpHost?: string;




@ApiProperty({ required: false })
@IsOptional()

@Transform(({ value }) => (value === '' || value === null || value === undefined ? undefined : value))
@Type(() => Number)
@IsNumber()

smtpPort?: number;




@ApiProperty({ required: false })
@IsOptional()


smtpSecure?: boolean;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

smtpFrom?: string;



@ApiPropertyOptional({ type: [ProjectsModuleDto] })
@IsOptional()
@IsArray()
@ValidateNested({ each: true })
@Type(() => ProjectsModuleDto)
projectsModules?: ProjectsModuleDto[];



@ApiPropertyOptional({ type: [ProjectsBusinessRuleDto] })
@IsOptional()
@IsArray()
@ValidateNested({ each: true })
@Type(() => ProjectsBusinessRuleDto)
projectsBusinessRules?: ProjectsBusinessRuleDto[];




@ApiProperty({ required: false })
@IsOptional()

@IsString()

linkToProjectDesignSystem?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

linkToProjectDesignToSprints?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

linkToProjectDesignDiscovery?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

linkToBackendGitRepository?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

linkToFrontendGitRepository?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

linkToSprints?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

linkToProjectManagementTool?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

linkToProjectTechnicalDocumentation?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

linkToCloudComputingFrontendProvider?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

linkToCloudComputingBackendProvider?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

linkToCloudComputingDatabaseProvider?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

linkToCloudComputingStorageProvider?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

linkToCloudComputingMonitoringProvider?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

linkToCloudComputingDeploymentProvider?: string;




@ApiProperty({ required: false })
@IsOptional()

@IsString()

linkToUsersAndPasswords?: string;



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