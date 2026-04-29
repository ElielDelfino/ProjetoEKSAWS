import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { SkillsEntity } from "./skills.entity";
import { CreateSkillsDto, UpdateSkillsDto } from "../../dto";
import { Skills } from "../../models";
import { SkillsRepository } from "../skills.repository.interface";

@Injectable()
export class SkillsSQLRepository implements SkillsRepository {
  constructor(
    @InjectRepository(SkillsEntity)
    private skillsRepository: Repository<SkillsEntity>
  ) {}

  async create(skillsDto: CreateSkillsDto, workspace: string, createdBy: string): Promise<Skills> {
    const skillsData = {
      ...skillsDto,
      workspace,
      createdBy: skillsDto.createdBy || createdBy,
    };
    
    const savedSkills = await this.skillsRepository.save(skillsData as unknown as SkillsEntity);
    return this.findById(savedSkills.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Skills[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.skillsRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.skillsRepository.metadata;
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
    
    const skillss = await this.skillsRepository.find(findOptions);

    const data = skillss.map((skills) =>
      this.transformEntityToResponse(skills)
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<Skills> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const skills = await this.skillsRepository.findOne({ 
      where: whereCondition
    });
    if (!skills) return null;
    return this.transformEntityToResponse(skills);
  }

  async update(id: string, skillsDto: UpdateSkillsDto, workspace: string): Promise<Skills> {
    const skills = await this.skillsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!skills) {
      throw new Error(`Skills with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...skillsDto };

    await this.skillsRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const skills = await this.skillsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!skills) {
      throw new Error(`Skills with id ${id} not found in workspace ${workspace}`);
    }

    await this.skillsRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(skills: SkillsEntity): Skills {
    const responseData = {
      ...skills,
      _id: skills.id.toString(),
      createdAt: skills.createdAt instanceof Date 
        ? skills.createdAt.toISOString() 
        : skills.createdAt,
      updatedAt: skills.updatedAt instanceof Date 
        ? skills.updatedAt.toISOString() 
        : skills.updatedAt,
    };

    return new Skills(responseData);
  }

}
