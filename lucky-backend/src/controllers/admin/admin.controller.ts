import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import Joi from 'joi';
import { AuthAdmin, AuthUser } from 'src/decorators';
import { Admin } from 'src/models/Admin';
import { AdminService } from 'src/services/admin.service';
import { predicate } from 'src/utils/predicate';
import { validate } from 'src/utils/validate';

@Controller('/admin')
export class AdminController {
  constructor(
    private adminService: AdminService,
  ) { }

  // 管理员详情
  @Get('info')
  @AuthAdmin()
  async info(@AuthUser() user: Admin) {
    return await this.adminService.getAdminInfo(user.id);
  }

  // 管理员修改密码
  @Post('changePassword')
  @AuthAdmin()
  async changePassword(@AuthUser() user: Admin, @Body() body: any) {
    const params = validate(body, {
      password_old: Joi.string().min(6).max(20).required(),
      password_new: Joi.string().min(6).max(20).required(),
      password_new_confirm: Joi.string().min(6).max(20).required(),
    });
    predicate(params.password_new === params.password_new_confirm, "The new password does not match the confirmed password");

    return await this.adminService.changeAdminPassword(user.id, params.password_old, params.password_new);
  }

  // 管理员列表
  @Get('list')
  @AuthAdmin()
  async list(@Query() query: any) {
    const { page = 1, limit = 10 } = query;
    return await this.adminService.getAdminList(page, limit);
  }

  // 管理员新增与修改
  @Post('save')
  @AuthAdmin()
  async save(@Body() body: any) {
    const params = validate(body, {
      id: Joi.optional(),
      username: Joi.string().min(3).max(20).required(),
      password: Joi.string().min(6).max(20).empty(""),
      menu_ids: Joi.array().items(Joi.number()).required(),
      role_ids: Joi.array().items(Joi.number()).required(),
      table_id: Joi.optional().allow(null),
      allow_change_odds_trigger: Joi.boolean().optional(),
    });

    return await this.adminService.saveAdmin(
      params.id,
      params.username,
      params.password,
      params.menu_ids,
      params.role_ids,
      params.table_id,
      params.allow_change_odds_trigger ?? false,
    );
  }

  // 管理员删除
  @Post('delete')
  @AuthAdmin()
  async delete(@Body() body: any) {
    const { id } = body;
    return await this.adminService.deleteAdmin(id);
  }
}
