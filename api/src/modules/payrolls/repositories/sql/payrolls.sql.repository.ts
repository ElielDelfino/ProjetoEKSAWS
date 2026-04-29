import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { PayrollsEntity } from "./payrolls.entity";
// import { PeopleEntity } from "../../../people/repositories/sql/people.entity";
import { CreatePayrollsDto, UpdatePayrollsDto } from "../../dto";
import { Payrolls } from "../../models";
import { PayrollsRepository } from "../payrolls.repository.interface";

@Injectable()
export class PayrollsSQLRepository implements PayrollsRepository {
  constructor(
    @InjectRepository(PayrollsEntity)
    private payrollsRepository: Repository<PayrollsEntity>
  ) {}

  async create(payrollsDto: CreatePayrollsDto, workspace: string, createdBy: string): Promise<Payrolls> {
    const payrollsData = {
      ...payrollsDto,
      workspace,
      createdBy: payrollsDto.createdBy || createdBy,
    };
    
    const savedPayrolls = await this.payrollsRepository.save(payrollsData as unknown as PayrollsEntity);
    return this.findById(savedPayrolls.id.toString(), workspace);
  }

  async findAll(workspace: string | null, page?: number, limit?: number, filters?: string, sort?: {field: string, direction: 'asc' | 'desc'}): Promise<{ data: Payrolls[], total: number }> {
    const whereCondition: any = {};
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }

    // TODO: Implement filters

    // Get total count
    const total = await this.payrollsRepository.count({ where: whereCondition });
    
    // Build query options
    let orderObject: any = { createdAt: 'DESC' };
    if (sort && sort.field && sort.direction) {
      const metadata = this.payrollsRepository.metadata;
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
    
    const payrollss = await this.payrollsRepository.find(findOptions);

    const data = await Promise.all(
      payrollss.map(async (payrolls) => {
        const base = this.transformEntityToResponse(payrolls);
        return this.appendRelations(base);
      })
    );
    
    return {
      data,
      total
    };
  }

  async findById(id: string, workspace: string | null): Promise<Payrolls> {
    const whereCondition: any = { id: parseInt(id) };
    if (workspace !== null) {
      whereCondition.workspace = workspace;
    }
    const payrolls = await this.payrollsRepository.findOne({ 
      where: whereCondition
    });
    if (!payrolls) return null;
    return this.transformEntityToResponse(payrolls);
  }

  async update(id: string, payrollsDto: UpdatePayrollsDto, workspace: string): Promise<Payrolls> {
    const payrolls = await this.payrollsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!payrolls) {
      throw new Error(`Payrolls with id ${id} not found in workspace ${workspace}`);
    }

    const updateData: any = { ...payrollsDto };

    await this.payrollsRepository.update(parseInt(id), updateData as any);
    return this.findById(id, workspace);
  }

  async delete(id: string, workspace: string): Promise<void> {
    const payrolls = await this.payrollsRepository.findOne({ 
      where: { id: parseInt(id), workspace }
    });
    
    if (!payrolls) {
      throw new Error(`Payrolls with id ${id} not found in workspace ${workspace}`);
    }

    await this.payrollsRepository.delete(parseInt(id));
  }

  // Helper methods
  private transformEntityToResponse(payrolls: PayrollsEntity): Payrolls {
    const responseData = {
      ...payrolls,
      _id: payrolls.id.toString(),
      createdAt: payrolls.createdAt instanceof Date 
        ? payrolls.createdAt.toISOString() 
        : payrolls.createdAt,
      updatedAt: payrolls.updatedAt instanceof Date 
        ? payrolls.updatedAt.toISOString() 
        : payrolls.updatedAt,
    };

    return new Payrolls(responseData);
  }

  private async appendRelations(entity: Payrolls): Promise<Payrolls> {
    const entityData: any = JSON.parse(JSON.stringify(entity ?? {}));
    const manager = this.payrollsRepository.manager;

  /*
    if (entityData['personId']) {
      try {
        const repository = manager.getRepository(PeopleEntity);
        const relatedEntity = await repository.findOne({
          where: { _id: entityData['personId'] },
        });
        if (relatedEntity) {
          entityData['person'] = relatedEntity;
        }
      } catch (error) {
        console.warn(`⚠️ Falha ao carregar relação personId:`, error);
      }
    }
*/
    return new Payrolls(entityData);
  }

}
