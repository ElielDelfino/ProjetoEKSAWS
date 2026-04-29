import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { WarehouseLocationsEntity } from "./warehouse-locations.entity";
import { CreateWarehouseLocationsDto, UpdateWarehouseLocationsDto } from "../../dto";
import { WarehouseLocations } from "../../models";
import { WarehouseLocationsRepository } from "../warehouse-locations.repository.interface";

@Injectable()
export class WarehouseLocationsSQLRepository implements WarehouseLocationsRepository {
  constructor(
    @InjectRepository(WarehouseLocationsEntity)
    private warehouseLocationsRepository: Repository<WarehouseLocationsEntity>
  ) {}

  async create(warehouseLocationsDto: CreateWarehouseLocationsDto, workspace: string, createdBy: string): Promise<WarehouseLocations> {
    const warehouseLocationsData = {
      ...warehouseLocationsDto,
      workspace,
      createdBy: warehouseLocationsDto.createdBy || createdBy,
    };
    
    const savedWarehouseLocations = await this.warehouseLocationsRepository.save(warehouseLocationsData as unknown as WarehouseLocationsEntity);
    return this.findById(savedWarehouseLocations.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: WarehouseLocations[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.warehouseLocationsRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.warehouseLocationsRepository.metadata;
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
    
    const warehouseLocationss = await this.warehouseLocationsRepository.find(findOptions);

    const data = warehouseLocationss.map((warehouseLocations) =>
      this.transformEntityToResponse(warehouseLocations)
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<WarehouseLocations> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const warehouseLocations = await this.warehouseLocationsRepository.findOne({ 
      where: whereCondition
    });
    if (!warehouseLocations) return null;
    return this.transformEntityToResponse(warehouseLocations);
  }

  async update(id: string, warehouseLocationsDto: UpdateWarehouseLocationsDto, workspace: string): Promise<WarehouseLocations> {
    const warehouseLocations = await this.warehouseLocationsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!warehouseLocations) {
      throw new Error(`WarehouseLocations with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...warehouseLocationsDto };

    await this.warehouseLocationsRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const warehouseLocations = await this.warehouseLocationsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!warehouseLocations) {
      throw new Error(`WarehouseLocations with id ${id} not found in workspace ${workspace}`);
    }

    await this.warehouseLocationsRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(warehouseLocations: WarehouseLocationsEntity): WarehouseLocations {
    const responseData = {
      ...warehouseLocations,
      _id: warehouseLocations.id.toString(),
      createdAt: warehouseLocations.createdAt instanceof Date 
        ? warehouseLocations.createdAt.toISOString() 
        : warehouseLocations.createdAt,
      updatedAt: warehouseLocations.updatedAt instanceof Date 
        ? warehouseLocations.updatedAt.toISOString() 
        : warehouseLocations.updatedAt,
    };

    return new WarehouseLocations(responseData);
  }

}
