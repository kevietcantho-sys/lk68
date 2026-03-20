import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CustomerService } from 'src/models/CustomerService';
import { Admin } from 'src/models/Admin';
import { AdminLogService } from './adminLog.service';
import { APIException } from 'src/exceptions';

type CustomerServicePayload = {
  type: string;
  name: string;
  link: string;
  remark?: string | null;
};

@Injectable()
export class CustomerServiceService {
  constructor(
    @InjectRepository(CustomerService)
    private readonly customerServiceRepository: Repository<CustomerService>,
    private readonly adminLogService: AdminLogService,
  ) {}

  async getList(page: number, limit: number) {
    const [data, total] = await this.customerServiceRepository.findAndCount({
      order: { id: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });

    return { data, total };
  }

  async getAll(type?: string) {
    const where = type ? { type } : undefined;
    return await this.customerServiceRepository.find({
      where,
      order: { id: 'ASC' },
    });
  }

  async getById(id: number) {
    const record = await this.customerServiceRepository.findOne({
      where: { id },
    });

    if (!record) {
      throw new APIException('Customer service not found');
    }

    return record;
  }

  async create(
    payload: CustomerServicePayload,
    admin: Admin,
    requestInfo: any,
    clientIp: string,
  ) {
    const entity = this.customerServiceRepository.create({
      ...payload,
      remark: payload.remark ?? null,
    });
    const saved = await this.customerServiceRepository.save(entity);

    await this.adminLogService.saveLog(admin, 'customer_service_create', requestInfo, clientIp);

    return saved;
  }

  async update(
    id: number,
    payload: CustomerServicePayload,
    admin: Admin,
    requestInfo: any,
    clientIp: string,
  ) {
    const record = await this.customerServiceRepository.findOne({
      where: { id },
    });

    if (!record) {
      throw new APIException('Customer service not found');
    }

    record.type = payload.type;
    record.name = payload.name;
    record.link = payload.link;
    record.remark = payload.remark ?? null;

    const saved = await this.customerServiceRepository.save(record);

    await this.adminLogService.saveLog(admin, 'customer_service_update', requestInfo, clientIp);

    return saved;
  }

  async delete(id: number, admin: Admin, requestInfo: any, clientIp: string) {
    const record = await this.customerServiceRepository.findOne({
      where: { id },
    });

    if (!record) {
      throw new APIException('Customer service not found');
    }

    await this.customerServiceRepository.remove(record);

    await this.adminLogService.saveLog(admin, 'customer_service_delete', requestInfo, clientIp);

    return true;
  }
}
