import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { AvailabilitySchedulesEntity } from "./availability-schedules.entity";
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";
import { CreateAvailabilitySchedulesDto, UpdateAvailabilitySchedulesDto } from "../../dto";
import { AvailabilitySchedules } from "../../models";
import { AvailabilitySchedulesRepository } from "../availability-schedules.repository.interface";

@Injectable()
export class AvailabilitySchedulesSQLRepository implements AvailabilitySchedulesRepository {
  constructor(
    @InjectRepository(AvailabilitySchedulesEntity)
    private availabilitySchedulesRepository: Repository<AvailabilitySchedulesEntity>
  ) {}

  async create(availabilitySchedulesDto: CreateAvailabilitySchedulesDto, workspace: string, createdBy: string): Promise<AvailabilitySchedules> {
    const availabilitySchedulesData = {
      ...availabilitySchedulesDto,
      workspace,
      createdBy: availabilitySchedulesDto.createdBy || createdBy,
    };
    
    const savedAvailabilitySchedules = await this.availabilitySchedulesRepository.save(availabilitySchedulesData as unknown as AvailabilitySchedulesEntity);
    return this.findById(savedAvailabilitySchedules.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: AvailabilitySchedules[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.availabilitySchedulesRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.availabilitySchedulesRepository.metadata;
      const fieldExists = metadata.columns.find(column => column.propertyName === sort.field);
      if (fieldExists) {
        orderObject = { [sort.field]: sort.direction.toUpperCase() };
      }
    }
    
    const findOptions: any = { 
      where: whereCondition,
      order: orderObject
    };
    
    // Apply pagination if provided
    if (page !== undefined && limit !== undefined) {
      const skip = (page - 1) * limit;
      findOptions.skip = skip;
      findOptions.take = limit;
    }
    
    const availabilityScheduless = await this.availabilitySchedulesRepository.find(findOptions);

    const data = await Promise.all(
      availabilityScheduless.map(async (availabilitySchedules) => {
        const base = this.transformEntityToResponse(availabilitySchedules);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<AvailabilitySchedules> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const availabilitySchedules = await this.availabilitySchedulesRepository.findOne({ 
      where: whereCondition
    });
    if (!availabilitySchedules) return null;
    return this.transformEntityToResponse(availabilitySchedules);
  }

  async update(id: string, availabilitySchedulesDto: UpdateAvailabilitySchedulesDto, workspace: string): Promise<AvailabilitySchedules> {
    const availabilitySchedules = await this.availabilitySchedulesRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!availabilitySchedules) {
      throw new Error(`AvailabilitySchedules with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...availabilitySchedulesDto };

    await this.availabilitySchedulesRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const availabilitySchedules = await this.availabilitySchedulesRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!availabilitySchedules) {
      throw new Error(`AvailabilitySchedules with id ${id} not found in workspace ${workspace}`);
    }

    await this.availabilitySchedulesRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(availabilitySchedules: AvailabilitySchedulesEntity): AvailabilitySchedules {
    const responseData: any = {
      ...availabilitySchedules,
      _id: availabilitySchedules.id.toString(),
      createdAt: availabilitySchedules.createdAt instanceof Date 
        ? availabilitySchedules.createdAt.toISOString() 
        : availabilitySchedules.createdAt,
      updatedAt: availabilitySchedules.updatedAt instanceof Date 
        ? availabilitySchedules.updatedAt.toISOString() 
        : availabilitySchedules.updatedAt,
    };

    return new AvailabilitySchedules(responseData);
  }

  private async appendRelations(entity: AvailabilitySchedules): Promise<AvailabilitySchedules> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const manager = this.availabilitySchedulesRepository.manager;

  /*
    if (entityData['personId']) {
      try {
        const repository = manager.getRepository(PeopleEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['personId'] },
        });
        if (relatedEntity) {
          entityData['person'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação personId:`, error);
      }
    }
*/
    return new AvailabilitySchedules(entityData);
  }

}
