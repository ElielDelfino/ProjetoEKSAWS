import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { AppointmentByAisEntity } from "./appointment-by-ais.entity";
// import { AvailabilitySchedulesEntity } from "../../../availability-schedules/repositories/sql/availability-schedules.entity";
// import { PersonByAisEntity } from "../../../person-by-ais/repositories/sql/person-by-ais.entity";
import { CreateAppointmentByAisDto, UpdateAppointmentByAisDto } from "../../dto";
import { AppointmentByAis } from "../../models";
import { AppointmentByAisRepository } from "../appointment-by-ais.repository.interface";

@Injectable()
export class AppointmentByAisSQLRepository implements AppointmentByAisRepository {
  constructor(
    @InjectRepository(AppointmentByAisEntity)
    private appointmentByAisRepository: Repository<AppointmentByAisEntity>
  ) {}

  async create(appointmentByAisDto: CreateAppointmentByAisDto, workspace: string, createdBy: string): Promise<AppointmentByAis> {
    const appointmentByAisData = {
      ...appointmentByAisDto,
      workspace,
      createdBy: appointmentByAisDto.createdBy || createdBy,
    };
    
    const savedAppointmentByAis = await this.appointmentByAisRepository.save(appointmentByAisData as unknown as AppointmentByAisEntity);
    return this.findById(savedAppointmentByAis.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: AppointmentByAis[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.appointmentByAisRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.appointmentByAisRepository.metadata;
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
    
    const appointmentByAiss = await this.appointmentByAisRepository.find(findOptions);

    const data = await Promise.all(
      appointmentByAiss.map(async (appointmentByAis) => {
        const base = this.transformEntityToResponse(appointmentByAis);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<AppointmentByAis> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const appointmentByAis = await this.appointmentByAisRepository.findOne({ 
      where: whereCondition
    });
    if (!appointmentByAis) return null;
    return this.transformEntityToResponse(appointmentByAis);
  }

  async update(id: string, appointmentByAisDto: UpdateAppointmentByAisDto, workspace: string): Promise<AppointmentByAis> {
    const appointmentByAis = await this.appointmentByAisRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!appointmentByAis) {
      throw new Error(`AppointmentByAis with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...appointmentByAisDto };

    await this.appointmentByAisRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const appointmentByAis = await this.appointmentByAisRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!appointmentByAis) {
      throw new Error(`AppointmentByAis with id ${id} not found in workspace ${workspace}`);
    }

    await this.appointmentByAisRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(appointmentByAis: AppointmentByAisEntity): AppointmentByAis {
    const responseData: any = {
      ...appointmentByAis,
      _id: appointmentByAis.id.toString(),
      createdAt: appointmentByAis.createdAt instanceof Date 
        ? appointmentByAis.createdAt.toISOString() 
        : appointmentByAis.createdAt,
      updatedAt: appointmentByAis.updatedAt instanceof Date 
        ? appointmentByAis.updatedAt.toISOString() 
        : appointmentByAis.updatedAt,
    };

    return new AppointmentByAis(responseData);
  }

  private async appendRelations(entity: AppointmentByAis): Promise<AppointmentByAis> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const manager = this.appointmentByAisRepository.manager;

  /*
    if (entityData['availabilityScheduleId']) {
      try {
        const repository = manager.getRepository(AvailabilitySchedulesEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['availabilityScheduleId'] },
        });
        if (relatedEntity) {
          entityData['availabilitySchedule'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação availabilityScheduleId:`, error);
      }
    }
*/
    if (Array.isArray(entityData['involved'])) {
      entityData['involved'] = await Promise.all(
        (entityData['involved'] as any[]).map(async (item: any) => {
          const itemData: any = { ...item };
/*
          if (itemData['involvedPersonId']) {
            try {
              const repository = manager.getRepository(PersonByAisEntity);
              const relatedEntity = await repository.findOne({
                where: { _id: itemData['involvedPersonId'] },
              });
              if (relatedEntity) {
                itemData['involvedPerson'] = relatedEntity;
              }
            } catch (error) {
              console.warn(`⚠️ Falha ao carregar relação involved.involvedPersonId:`, error);
            }
          }
*/
          return itemData;
        })
      );
    }

    return new AppointmentByAis(entityData);
  }

}
