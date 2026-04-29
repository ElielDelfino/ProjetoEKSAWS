import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ServicesEntity } from "./services.entity";
import { CreateServicesDto, UpdateServicesDto } from "../../dto";
import { Services } from "../../models";
import { ServicesRepository } from "../services.repository.interface";

@Injectable()
export class ServicesSQLRepository implements ServicesRepository {
  constructor(
    @InjectRepository(ServicesEntity)
    private servicesRepository: Repository<ServicesEntity>
  ) {}

  async create(servicesDto: CreateServicesDto, workspace: string, createdBy: string): Promise<Services> {
    const servicesData = {
      ...servicesDto,
      workspace,
      createdBy: servicesDto.createdBy || createdBy,
    };
    
    const savedServices = await this.servicesRepository.save(servicesData as unknown as ServicesEntity);
    return this.findById(savedServices.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Services[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.servicesRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.servicesRepository.metadata;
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
    
    const servicess = await this.servicesRepository.find(findOptions);

    const data = servicess.map((services) =>
      this.transformEntityToResponse(services)
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<Services> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const services = await this.servicesRepository.findOne({ 
      where: whereCondition
    });
    if (!services) return null;
    return this.transformEntityToResponse(services);
  }

  async update(id: string, servicesDto: UpdateServicesDto, workspace: string): Promise<Services> {
    const services = await this.servicesRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!services) {
      throw new Error(`Services with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...servicesDto };

    await this.servicesRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const services = await this.servicesRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!services) {
      throw new Error(`Services with id ${id} not found in workspace ${workspace}`);
    }

    await this.servicesRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(services: ServicesEntity): Services {
    const responseData = {
      ...services,
      _id: services.id.toString(),
      createdAt: services.createdAt instanceof Date 
        ? services.createdAt.toISOString() 
        : services.createdAt,
      updatedAt: services.updatedAt instanceof Date 
        ? services.updatedAt.toISOString() 
        : services.updatedAt,
    };

    return new Services(responseData);
  }

}
