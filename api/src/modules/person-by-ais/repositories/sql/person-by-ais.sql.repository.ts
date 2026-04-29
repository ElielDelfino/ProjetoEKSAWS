import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { PersonByAisEntity } from "./person-by-ais.entity";
import { CreatePersonByAisDto, UpdatePersonByAisDto } from "../../dto";
import { PersonByAis } from "../../models";
import { PersonByAisRepository } from "../person-by-ais.repository.interface";

@Injectable()
export class PersonByAisSQLRepository implements PersonByAisRepository {
  constructor(
    @InjectRepository(PersonByAisEntity)
    private personByAisRepository: Repository<PersonByAisEntity>
  ) {}

  async create(personByAisDto: CreatePersonByAisDto, workspace: string, createdBy: string): Promise<PersonByAis> {
    const personByAisData = {
      ...personByAisDto,
      workspace,
      createdBy: personByAisDto.createdBy || createdBy,
    };
    
    const savedPersonByAis = await this.personByAisRepository.save(personByAisData as unknown as PersonByAisEntity);
    return this.findById(savedPersonByAis.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: PersonByAis[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.personByAisRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.personByAisRepository.metadata;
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
    
    const personByAiss = await this.personByAisRepository.find(findOptions);

    const data = personByAiss.map((personByAis) =>
      this.transformEntityToResponse(personByAis)
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<PersonByAis> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const personByAis = await this.personByAisRepository.findOne({ 
      where: whereCondition
    });
    if (!personByAis) return null;
    return this.transformEntityToResponse(personByAis);
  }

  async update(id: string, personByAisDto: UpdatePersonByAisDto, workspace: string): Promise<PersonByAis> {
    const personByAis = await this.personByAisRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!personByAis) {
      throw new Error(`PersonByAis with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...personByAisDto };

    await this.personByAisRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const personByAis = await this.personByAisRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!personByAis) {
      throw new Error(`PersonByAis with id ${id} not found in workspace ${workspace}`);
    }

    await this.personByAisRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(personByAis: PersonByAisEntity): PersonByAis {
    const responseData = {
      ...personByAis,
      _id: personByAis.id.toString(),
      createdAt: personByAis.createdAt instanceof Date 
        ? personByAis.createdAt.toISOString() 
        : personByAis.createdAt,
      updatedAt: personByAis.updatedAt instanceof Date 
        ? personByAis.updatedAt.toISOString() 
        : personByAis.updatedAt,
    };

    return new PersonByAis(responseData);
  }

}
