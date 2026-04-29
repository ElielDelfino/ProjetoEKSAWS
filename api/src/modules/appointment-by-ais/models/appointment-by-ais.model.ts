import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";


import { Types } from 'mongoose';

// import { AvailabilitySchedules } from '../../availability-schedules/models/availability-schedules.model';

// import { PersonByAis } from '../../person-by-ais/models/person-by-ais.model';

export class Involved {

  @ApiProperty({
        example: 'Sample involvedPersonId',
    description: 'involvedPersonId value',
      })
    @IsNotEmpty()
      @IsString()
    involvedPersonId: any;
    @ApiProperty({
    description: 'involvedPerson related data',
    required: false,
  })
  @IsOptional()
  involvedPerson?: any;
  }

export class AppointmentByAis {
  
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
        type: [String],
    example: ['item1', 'item2', 'item3'],
        description: 'involved array',
  })
  @IsOptional()
    @IsArray()
  @IsString({ each: true })
  involved?: string[];
  
  constructor(data: Partial<AppointmentByAis>) {
    Object.assign(this, data);
  }
}