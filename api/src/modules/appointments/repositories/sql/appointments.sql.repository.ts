import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { AppointmentsEntity } from "./appointments.entity";
// import { AvailabilitySchedulesEntity } from "../../../availability-schedules/repositories/sql/availability-schedules.entity";
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";
// import { CompaniesEntity } from "../../../companies/repositories/sql/companies.entity";
import { CreateAppointmentsDto, UpdateAppointmentsDto } from "../../dto";
import { Appointments } from "../../models";
import { AppointmentsRepository } from "../appointments.repository.interface";

@Injectable()
export class AppointmentsSQLRepository implements AppointmentsRepository {
  constructor(
    @InjectRepository(AppointmentsEntity)
    private appointmentsRepository: Repository<AppointmentsEntity>
  ) {}

  async create(appointmentsDto: CreateAppointmentsDto, workspace: string, createdBy: string): Promise<Appointments> {
    const appointmentsData = {
      ...appointmentsDto,
      workspace,
      createdBy: appointmentsDto.createdBy || createdBy,
    };
    
    const savedAppointments = await this.appointmentsRepository.save(appointmentsData as unknown as AppointmentsEntity);
    return this.findById(savedAppointments.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Appointments[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.appointmentsRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.appointmentsRepository.metadata;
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
    
    const appointmentss = await this.appointmentsRepository.find(findOptions);

    const data = await Promise.all(
      appointmentss.map(async (appointments) => {
        const base = this.transformEntityToResponse(appointments);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<Appointments> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const appointments = await this.appointmentsRepository.findOne({ 
      where: whereCondition
    });
    if (!appointments) return null;
    return this.transformEntityToResponse(appointments);
  }

  async update(id: string, appointmentsDto: UpdateAppointmentsDto, workspace: string): Promise<Appointments> {
    const appointments = await this.appointmentsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!appointments) {
      throw new Error(`Appointments with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...appointmentsDto };

    await this.appointmentsRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const appointments = await this.appointmentsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!appointments) {
      throw new Error(`Appointments with id ${id} not found in workspace ${workspace}`);
    }

    await this.appointmentsRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(appointments: AppointmentsEntity): Appointments {
    const responseData: any = {
      ...appointments,
      _id: appointments.id.toString(),
      createdAt: appointments.createdAt instanceof Date 
        ? appointments.createdAt.toISOString() 
        : appointments.createdAt,
      updatedAt: appointments.updatedAt instanceof Date 
        ? appointments.updatedAt.toISOString() 
        : appointments.updatedAt,
    };

    return new Appointments(responseData);
  }

  private async appendRelations(entity: Appointments): Promise<Appointments> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const manager = this.appointmentsRepository.manager;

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
              const repository = manager.getRepository(PeopleEntity);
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
/*
          if (itemData['involvedCompanyId']) {
            try {
              const repository = manager.getRepository(CompaniesEntity);
              const relatedEntity = await repository.findOne({
                where: { _id: itemData['involvedCompanyId'] },
              });
              if (relatedEntity) {
                itemData['involvedCompany'] = relatedEntity;
              }
            } catch (error) {
              console.warn(`⚠️ Falha ao carregar relação involved.involvedCompanyId:`, error);
            }
          }
*/
          return itemData;
        })
      );
    }

    return new Appointments(entityData);
  }

}
