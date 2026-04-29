import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { PeopleEntity } from "./people.entity";
import { CreatePeopleDto, UpdatePeopleDto } from "../../dto";
import { People } from "../../models";
import { PeopleRepository } from "../people.repository.interface";

@Injectable()
export class PeopleSQLRepository implements PeopleRepository {
  constructor(
    @InjectRepository(PeopleEntity)
    private peopleRepository: Repository<PeopleEntity>
  ) {}

  async create(peopleDto: CreatePeopleDto, workspace: string, createdBy: string): Promise<People> {
    if (peopleDto.cpf !== undefined && peopleDto.cpf !== null) {
      const existingPeople = await this.peopleRepository.findOne({ 
        where: { 
          cpf: peopleDto.cpf, 
          workspace 
        }
      });
      if (existingPeople) {
        throw new Error(`cpf must be unique. A record with this cpf already exists.`);
      }
    }
    if (peopleDto.passport !== undefined && peopleDto.passport !== null) {
      const existingPeople = await this.peopleRepository.findOne({ 
        where: { 
          passport: peopleDto.passport, 
          workspace 
        }
      });
      if (existingPeople) {
        throw new Error(`passport must be unique. A record with this passport already exists.`);
      }
    }
    const peopleData = {
      ...peopleDto,
      workspace,
      createdBy: peopleDto.createdBy || createdBy,
    };
    
    const savedPeople = await this.peopleRepository.save(peopleData as unknown as PeopleEntity);
    return this.findById(savedPeople.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: People[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.peopleRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.peopleRepository.metadata;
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
    
    const peoples = await this.peopleRepository.find(findOptions);

    const data = peoples.map((people) =>
      this.transformEntityToResponse(people)
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<People> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const people = await this.peopleRepository.findOne({ 
      where: whereCondition
    });
    if (!people) return null;
    return this.transformEntityToResponse(people);
  }

  async update(id: string, peopleDto: UpdatePeopleDto, workspace: string): Promise<People> {
    const people = await this.peopleRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!people) {
      throw new Error(`People with id ${id} not found in workspace ${workspace}`);
    }

    if (peopleDto.cpf !== undefined && peopleDto.cpf !== null) {
      const existingPeople = await this.peopleRepository
        .createQueryBuilder()
        .where('cpf = :value', { value: peopleDto.cpf })
        .andWhere('workspace = :workspace', { workspace })
        .andWhere('id != :id', { id: parseInt(id) })
        .getOne();
      if (existingPeople) {
        throw new Error(`cpf must be unique. A record with this cpf already exists.`);
      }
    }
    if (peopleDto.passport !== undefined && peopleDto.passport !== null) {
      const existingPeople = await this.peopleRepository
        .createQueryBuilder()
        .where('passport = :value', { value: peopleDto.passport })
        .andWhere('workspace = :workspace', { workspace })
        .andWhere('id != :id', { id: parseInt(id) })
        .getOne();
      if (existingPeople) {
        throw new Error(`passport must be unique. A record with this passport already exists.`);
      }
    }
    const updateData: any = { ...peopleDto };

    await this.peopleRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const people = await this.peopleRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!people) {
      throw new Error(`People with id ${id} not found in workspace ${workspace}`);
    }

    await this.peopleRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(people: PeopleEntity): People {
    const responseData = {
      ...people,
      _id: people.id.toString(),
      createdAt: people.createdAt instanceof Date 
        ? people.createdAt.toISOString() 
        : people.createdAt,
      updatedAt: people.updatedAt instanceof Date 
        ? people.updatedAt.toISOString() 
        : people.updatedAt,
    };

    return new People(responseData);
  }

}
