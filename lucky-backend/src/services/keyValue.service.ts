import { Injectable, Logger } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { randomInt } from "crypto";
import * as math from "mathjs";
import { APIException } from "src/exceptions";
import { Admin } from "src/models/Admin";
import { KeyValue } from "src/models/KeyValue";
import { Like, Repository } from "typeorm";
import { AdminLogService } from "./adminLog.service";


@Injectable()
export class KeyValueService {
  private readonly logger = new Logger(KeyValueService.name);

  constructor(
    @InjectRepository(KeyValue)
    private keyValueRepository: Repository<KeyValue>,
    private adminLogService: AdminLogService,
  ) { }


  // 获取列表
  async geList(page: number, limit: number, keyword: string) {
    var where;
    if (keyword !== null) {
      where = { key: Like("%" + keyword + "%") };
    }
    const data = await this.keyValueRepository.findAndCount({
      where: where,
      skip: (page - 1) * limit,
      take: limit
    });
    return {
      data: data[0],
      total: data[1],
    };
  }

  //参数设置新增与修改
  async save(id: number, value: string, remark: string, admin: Admin, requestInfo: any, clinetIp: string) {
    if (value === null) {
      value = '';
    }

    await this.keyValueRepository.createQueryBuilder()
      .update(KeyValue)
      .set({ value: value, remark: remark })
      .where("id = :id", { id: id })
      .execute();

    await this.adminLogService.saveLog(admin, 'settings', requestInfo, clinetIp);
  }


  async getByKey(key: string) {

    const data = await this.keyValueRepository.findOne({
      where: { key: key }
    });
    return data;
  }

  async getValue(key: string) {
    const data = await this.keyValueRepository.findOne({
      where: { key: key }
    });
    return data?.value || undefined;
  }
}
