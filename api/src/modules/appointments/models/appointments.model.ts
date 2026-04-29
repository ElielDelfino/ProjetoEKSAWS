import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";


import { Types } from 'mongoose';

// import { AvailabilitySchedules } from '../../availability-schedules/models/availability-schedules.model';

// import { People } from '../../people/models/people.model';

// import { Companies } from '../../companies/models/companies.model';

export class Involved {

  @ApiProperty({
        example: 'Sample involvedType',
    description: 'involvedType value',
      })
    @IsNotEmpty()
      @IsString()
    involvedType: string;
  
  @ApiProperty({
        example: 'Sample involvedPersonId',
    description: 'involvedPersonId value',
      })
    @IsOptional()
      @IsString()
    involvedPersonId?: any;
    @ApiProperty({
    description: 'involvedPerson related data',
    required: false,
  })
  @IsOptional()
  involvedPerson?: any;
  
  @ApiProperty({
        example: 'Sample involvedCompanyId',
    description: 'involvedCompanyId value',
      })
    @IsOptional()
      @IsString()
    involvedCompanyId?: any;
    @ApiProperty({
    description: 'involvedCompany related data',
    required: false,
  })
  @IsOptional()
  involvedCompany?: any;
  }

export class Appointments {
  
  @ApiProperty({
        example: 'Sample availabilityScheduleId',
    description: 'availabilityScheduleId value',
      })
    @IsOptional()
      @IsString()
    availabilityScheduleId?: any;
    
  @ApiProperty({
        example: 'Sample title',
    description: 'title value',
      })
    @IsOptional()
      @IsString()
    title?: string;
    
  @ApiProperty({
        example: 'Sample description',
    description: 'description value',
      })
    @IsOptional()
      @IsString()
    description?: string;
    
  @ApiProperty({
        example: 'Sample appointmentDate',
    description: 'appointmentDate value',
      })
    @IsOptional()
      @IsString()
    appointmentDate?: string;
    
  @ApiProperty({
        example: 'Sample appointmentTime',
    description: 'appointmentTime value',
      })
    @IsNotEmpty()
      @IsString()
    appointmentTime: string;
    
  @ApiProperty({
    description: 'availabilitySchedule related data',
    required: false,
  })
  @IsOptional()
  availabilitySchedule?: any;


  @ApiProperty({
    example: '2024-01-15T10:30:00Z',
    description: 'Data de criação',
  })
  @IsOptional()
  @IsDateString()
  createdAt?: string;

  @ApiProperty({
    example: '2024-01-15T10:30:00Z',
    description: 'Data de atualização',
  })
  @IsOptional()
  @IsDateString()
  updatedAt?: string;

  @ApiProperty({
    example: 'workspace123',
    description: 'ID do workspace'
  })
  @IsOptional()
  @IsString()
  workspaceId?: string;

  @ApiProperty({
    example: 'user123',
    description: 'ID do usuário criador'
  })
  @IsOptional()
  @IsString()
  createdBy?: string;

  @ApiProperty({
        type: [Involved],
        description: 'involved array',
  })
  @IsOptional()
    @ValidateNested({ each: true })
  @Type(() => Involved)
  involved?: Involved[];
  
  constructor(data: Partial<Appointments>) {
    Object.assign(this, data);
  }
}