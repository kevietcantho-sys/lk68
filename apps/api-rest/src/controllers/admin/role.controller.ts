import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import Joi from 'joi';
import { AuthAdmin } from 'src/decorators';
import { RoleService } from 'src/services/role.service';
import { validate } from 'src/utils/validate';

@Controller('/admin/role')
export class RoleController {
  constructor(
    private roleService: RoleService,
  ) { }

  // 获取所有角色
  @Get('all')
  @AuthAdmin()
  async all() {
    return await this.roleService.getAllRole();
  }

  // 角色列表
  @Get('list')
  @AuthAdmin()
  async list(@Query() query: any) {
    const { page = 1, limit = 10 } = query;
    return await this.roleService.getRoleList(page, limit);
  }

  // 角色新增与修改
  @Post('save')
  @AuthAdmin()
  async save(@Body() body: any) {
    const params = validate(body, {
      id: Joi.any().required(),
      name: Joi.string().required(),
      menu_ids: Joi.array().items(Joi.number().required()).required(),
    });
    return await this.roleService.saveRole(params.id, params.name, params.menu_ids);
  }

  // 角色删除
  @Post('delete')
  @AuthAdmin()
  async delete(@Body() body: any) {
    const { id } = body;
    return await this.roleService.deleteRole(id);
  }
}
