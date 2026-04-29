import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CrmCompaniesEntity } from "./crm-companies.entity";
// import { CompaniesEntity } from "../../../companies/repositories/sql/companies.entity";
import { CreateCrmCompaniesDto, UpdateCrmCompaniesDto } from "../../dto";
import { CrmCompanies } from "../../models";
import { CrmCompaniesRepository } from "../crm-companies.repository.interface";

@Injectable()
export class CrmCompaniesSQLRepository implements CrmCompaniesRepository {
  constructor(
    @InjectRepository(CrmCompaniesEntity)
    private crmCompaniesRepository: Repository<CrmCompaniesEntity>
  ) {}

  async create(crmCompaniesDto: CreateCrmCompaniesDto, workspace: string, createdBy: string): Promise<CrmCompanies> {
    const crmCompaniesData = {
      ...crmCompaniesDto,
      workspace,
      createdBy: crmCompaniesDto.createdBy || createdBy,
    };
    
    const savedCrmCompanies = await this.crmCompaniesRepository.save(crmCompaniesData as unknown as CrmCompaniesEntity);
    return this.findById(savedCrmCompanies.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: CrmCompanies[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.crmCompaniesRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.crmCompaniesRepository.metadata;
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
    
    const crmCompaniess = await this.crmCompaniesRepository.find(findOptions);

    const data = await Promise.all(
      crmCompaniess.map(async (crmCompanies) => {
        const base = this.transformEntityToResponse(crmCompanies);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<CrmCompanies> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const crmCompanies = await this.crmCompaniesRepository.findOne({ 
      where: whereCondition
    });
    if (!crmCompanies) return null;
    return this.transformEntityToResponse(crmCompanies);
  }

  async update(id: string, crmCompaniesDto: UpdateCrmCompaniesDto, workspace: string): Promise<CrmCompanies> {
    const crmCompanies = await this.crmCompaniesRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!crmCompanies) {
      throw new Error(`CrmCompanies with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...crmCompaniesDto };

    await this.crmCompaniesRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const crmCompanies = await this.crmCompaniesRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!crmCompanies) {
      throw new Error(`CrmCompanies with id ${id} not found in workspace ${workspace}`);
    }

    await this.crmCompaniesRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(crmCompanies: CrmCompaniesEntity): CrmCompanies {
    const responseData = {
      ...crmCompanies,
      _id: crmCompanies.id.toString(),
      createdAt: crmCompanies.createdAt instanceof Date 
        ? crmCompanies.createdAt.toISOString() 
        : crmCompanies.createdAt,
      updatedAt: crmCompanies.updatedAt instanceof Date 
        ? crmCompanies.updatedAt.toISOString() 
        : crmCompanies.updatedAt,
    };

    return new CrmCompanies(responseData);
  }

  private async appendRelations(entity: CrmCompanies): Promise<CrmCompanies> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const manager = this.crmCompaniesRepository.manager;

  /*
    if (entityData['companyId']) {
      try {
        const repository = manager.getRepository(CompaniesEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['companyId'] },
        });
        if (relatedEntity) {
          entityData['company'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação companyId:`, error);
      }
    }
*/
    return new CrmCompanies(entityData);
  }

}
