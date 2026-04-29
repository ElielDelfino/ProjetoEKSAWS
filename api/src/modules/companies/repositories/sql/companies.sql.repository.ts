import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, In } from "typeorm";
import { CompaniesEntity } from "./companies.entity";
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";
import { CreateCompaniesDto, UpdateCompaniesDto } from "../../dto";
import { Companies } from "../../models";
import { CompaniesRepository } from "../companies.repository.interface";

@Injectable()
export class CompaniesSQLRepository implements CompaniesRepository {
  constructor(
    @InjectRepository(CompaniesEntity)
    private companiesRepository: Repository<CompaniesEntity>
  ) {}

  async create(companiesDto: CreateCompaniesDto, workspace: string, createdBy: string): Promise<Companies> {
    if (companiesDto.cnpj !== undefined && companiesDto.cnpj !== null) {
      const existingCompanies = await this.companiesRepository.findOne({ 
        where: { 
          cnpj: companiesDto.cnpj, 
          workspace 
        }
      });
      if (existingCompanies) {
        throw new Error(`cnpj must be unique. A record with this cnpj already exists.`);
      }
    }
    const companiesData = {
      ...companiesDto,
      workspace,
      createdBy: companiesDto.createdBy || createdBy,
    };
    
    const savedCompanies = await this.companiesRepository.save(companiesData as unknown as CompaniesEntity);
    return this.findById(savedCompanies.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Companies[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.companiesRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.companiesRepository.metadata;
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
    
    const companiess = await this.companiesRepository.find(findOptions);

    const data = await Promise.all(
      companiess.map(async (companies) => {
        const base = this.transformEntityToResponse(companies);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<Companies> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const companies = await this.companiesRepository.findOne({ 
      where: whereCondition
    });
    if (!companies) return null;
    return this.transformEntityToResponse(companies);
  }

  async update(id: string, companiesDto: UpdateCompaniesDto, workspace: string): Promise<Companies> {
    const companies = await this.companiesRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!companies) {
      throw new Error(`Companies with id ${id} not found in workspace ${workspace}`);
    }

    if (companiesDto.cnpj !== undefined && companiesDto.cnpj !== null) {
      const existingCompanies = await this.companiesRepository
        .createQueryBuilder()
        .where('cnpj = :value', { value: companiesDto.cnpj })
        .andWhere('workspace = :workspace', { workspace })
        .andWhere('id != :id', { id: parseInt(id) })
        .getOne();
      if (existingCompanies) {
        throw new Error(`cnpj must be unique. A record with this cnpj already exists.`);
      }
    }
    const updateData: any = { ...companiesDto };

    await this.companiesRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const companies = await this.companiesRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!companies) {
      throw new Error(`Companies with id ${id} not found in workspace ${workspace}`);
    }

    await this.companiesRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(companies: CompaniesEntity): Companies {
    const responseData = {
      ...companies,
      _id: companies.id.toString(),
      createdAt: companies.createdAt instanceof Date 
        ? companies.createdAt.toISOString() 
        : companies.createdAt,
      updatedAt: companies.updatedAt instanceof Date 
        ? companies.updatedAt.toISOString() 
        : companies.updatedAt,
    };

    return new Companies(responseData);
  }

  private async appendRelations(entity: Companies): Promise<Companies> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const manager = this.companiesRepository.manager;

  /*
    if (entityData['companyPartnersId']) {
      try {
        const repository = manager.getRepository(PeopleEntity);
        const ids = this.normalizeToArray(entityData['companyPartnersId']);
        if (ids.length > 0) {
          const relatedEntities = await repository.find({
            where: { _id: In(ids) },
          });
          entityData['companyPartners'] = relatedEntities;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação companyPartnersId:`, error);
      }
    }
*/
    return new Companies(entityData);
  }

  private normalizeToArray(value: any): string[] {
    if (!value) {
      return [];
    }

    if (Array.isArray(value)) {
      return value.filter(Boolean);
    }

    if (typeof value === "string") {
      try {
        const parsed = JSON.parse(value);
        if (Array.isArray(parsed)) {
          return parsed.filter(Boolean);
        }
      } catch {
        return value
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);
      }
      return value ? [value] : [];
    }

    return [value].filter(Boolean);
  }
}
