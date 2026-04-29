import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { TagsEntity } from "./tags.entity";
import { CreateTagsDto, UpdateTagsDto } from "../../dto";
import { Tags } from "../../models";
import { TagsRepository } from "../tags.repository.interface";

@Injectable()
export class TagsSQLRepository implements TagsRepository {
  constructor(
    @InjectRepository(TagsEntity)
    private tagsRepository: Repository<TagsEntity>
  ) {}

  async create(tagsDto: CreateTagsDto, workspace: string, createdBy: string): Promise<Tags> {
    if (tagsDto.name !== undefined && tagsDto.name !== null) {
      const existingTags = await this.tagsRepository.findOne({ 
        where: { 
          name: tagsDto.name, 
          workspace 
        }
      });
      if (existingTags) {
        throw new Error(`name must be unique. A record with this name already exists.`);
      }
    }
    if (tagsDto.identifier !== undefined && tagsDto.identifier !== null) {
      const existingTags = await this.tagsRepository.findOne({ 
        where: { 
          identifier: tagsDto.identifier, 
          workspace 
        }
      });
      if (existingTags) {
        throw new Error(`identifier must be unique. A record with this identifier already exists.`);
      }
    }
    const tagsData = {
      ...tagsDto,
      workspace,
      createdBy: tagsDto.createdBy || createdBy,
    };
    
    const savedTags = await this.tagsRepository.save(tagsData as unknown as TagsEntity);
    return this.findById(savedTags.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Tags[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.tagsRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.tagsRepository.metadata;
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
    
    const tagss = await this.tagsRepository.find(findOptions);

    const data = tagss.map((tags) =>
      this.transformEntityToResponse(tags)
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<Tags> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const tags = await this.tagsRepository.findOne({ 
      where: whereCondition
    });
    if (!tags) return null;
    return this.transformEntityToResponse(tags);
  }

  async update(id: string, tagsDto: UpdateTagsDto, workspace: string): Promise<Tags> {
    const tags = await this.tagsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!tags) {
      throw new Error(`Tags with id ${id} not found in workspace ${workspace}`);
    }

    if (tagsDto.name !== undefined && tagsDto.name !== null) {
      const existingTags = await this.tagsRepository
        .createQueryBuilder()
        .where('name = :value', { value: tagsDto.name })
        .andWhere('workspace = :workspace', { workspace })
        .andWhere('id != :id', { id: parseInt(id) })
        .getOne();
      if (existingTags) {
        throw new Error(`name must be unique. A record with this name already exists.`);
      }
    }
    if (tagsDto.identifier !== undefined && tagsDto.identifier !== null) {
      const existingTags = await this.tagsRepository
        .createQueryBuilder()
        .where('identifier = :value', { value: tagsDto.identifier })
        .andWhere('workspace = :workspace', { workspace })
        .andWhere('id != :id', { id: parseInt(id) })
        .getOne();
      if (existingTags) {
        throw new Error(`identifier must be unique. A record with this identifier already exists.`);
      }
    }
    const updateData: any = { ...tagsDto };

    await this.tagsRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const tags = await this.tagsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!tags) {
      throw new Error(`Tags with id ${id} not found in workspace ${workspace}`);
    }

    await this.tagsRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(tags: TagsEntity): Tags {
    const responseData = {
      ...tags,
      _id: tags.id.toString(),
      createdAt: tags.createdAt instanceof Date 
        ? tags.createdAt.toISOString() 
        : tags.createdAt,
      updatedAt: tags.updatedAt instanceof Date 
        ? tags.updatedAt.toISOString() 
        : tags.updatedAt,
    };

    return new Tags(responseData);
  }

}
