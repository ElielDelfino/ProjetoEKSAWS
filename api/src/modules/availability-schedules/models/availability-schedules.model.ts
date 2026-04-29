import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDateString, IsNumber, IsOptional, ValidateNested, IsArray } from "class-validator";
import { Type } from "class-transformer";


import { Types } from 'mongoose';

// import { People } from '../../people/models/people.model';

export class AvailableTime {

  @ApiProperty({
        example: 'Sample dayOfWeek',
    description: 'dayOfWeek value',
      })
    @IsNotEmpty()
      @IsString()
    dayOfWeek: string;
  
  @ApiProperty({
        example: 'Sample startTime',
    description: 'startTime value',
      })
    @IsNotEmpty()
      @IsString()
    startTime: string;
  
  @ApiProperty({
        example: 'Sample endTime',
    description: 'endTime value',
      })
    @IsNotEmpty()
      @IsString()
    endTime: string;
  
  @ApiProperty({
        example: 5,
    description: 'duration number',
      })
    @IsNotEmpty()
      @IsNumber()
    duration: number;
  }
export class UnavailableDate {

  @ApiProperty({
        example: 'Sample date',
    description: 'date value',
      })
    @IsNotEmpty()
      @IsString()
    date: string;
  
  @ApiProperty({
        example: 'Sample reason',
    description: 'reason value',
      })
    @IsOptional()
      @IsString()
    reason?: string;
  }

export class AvailabilitySchedules {
  
  @ApiProperty({
        example: 'Sample personId',
    description: 'personId value',
      })
    @IsNotEmpty()
      @IsString()
    personId: any;
      
  @ApiProperty({
    description: 'person related data',
    required: false,
  })
  @IsOptional()
  person?: any;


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
        type: [AvailableTime],
        description: 'availableTimes array',
  })
  @IsOptional()
    @ValidateNested({ each: true })
  @Type(() => AvailableTime)
  availableTimes?: AvailableTime[];
    @ApiProperty({
        type: [UnavailableDate],
        description: 'unavailableDates array',
  })
  @IsOptional()
    @ValidateNested({ each: true })
  @Type(() => UnavailableDate)
  unavailableDates?: UnavailableDate[];
  
  constructor(data: Partial<AvailabilitySchedules>) {
    Object.assign(this, data);
  }
}