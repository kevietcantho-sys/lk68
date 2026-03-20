import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import Joi from 'joi';
import { AuthAdmin } from 'src/decorators';
import { MenuService } from 'src/services/menu.service';
import { validate } from 'src/utils/validate';

@Controller('/admin/menu')
export class MenuController {
  constructor(
    private menuService: MenuService,
  ) { }

  // 获取所有菜单
  @Get('all')
  @AuthAdmin()
  async all() {
    return await this.menuService.getAllMenu();
  }

  // 菜单列表
  @Get('list')
  @AuthAdmin()
  async list(@Query() query: any) {
    const { page = 1, limit = 10 } = query;
    return await this.menuService.getMenuList(page, limit);
  }

  // 菜单新增与修改
  @Post('save')
  @AuthAdmin()
  async save(@Body() body: any) {
    const params = validate(body, {
      id: Joi.any().required(),
      name: Joi.string().required(),
      route: Joi.string().required(),
    });
    return await this.menuService.saveMenu(params.id, params.name, params.route);
  }

  // 菜单删除
  @Post('delete')
  @AuthAdmin()
  async delete(@Body() body: any) {
    const { id } = body;
    return await this.menuService.deleteMenu(id);
  }
}
