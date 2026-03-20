import { Injectable, Logger } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { AdminPermission } from "src/models/AdminPermission";
import { Menu } from "src/models/Menu";
import { RolePermission } from "src/models/RolePermission";
import { EntityManager, Repository } from "typeorm";

@Injectable()
export class MenuService {
  private readonly logger = new Logger(MenuService.name);

  constructor(
    @InjectRepository(Menu)
    private menuRepository: Repository<Menu>,
  ) { }

  // 获取所有菜单
  async getAllMenu() {
    return await this.menuRepository.find();
  }

  // 获取菜单列表
  async getMenuList(page: number, limit: number) {
    const data = await this.menuRepository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      order: { id: "ASC" },
    });

    return {
      data: data[0],
      total: data[1],
    };
  }

  // 更新或创建菜单
  async saveMenu(id: number, name: string, route: string) {
    let menu_entity = null;
    if (id) {
      menu_entity = await this.menuRepository.findOneOrFail({ where: { id: id } });
    } else {
      menu_entity = new Menu();
    }
    menu_entity.name = name;
    menu_entity.route = route;

    return await this.menuRepository.save(menu_entity);
  }

  // 删除菜单
  async deleteMenu(id: number) {
    await this.menuRepository.manager.transaction(async (entityManager: EntityManager) => {
      const menu = await entityManager.findOneOrFail(Menu, { where: { id: id } });
      await entityManager.remove(menu);

      // 删除管理员权限
      const admin_permission = await entityManager.find(AdminPermission, { where: { menu_id: menu.id } });
      await entityManager.remove(admin_permission);

      // 删除角色权限
      const role_permission = await entityManager.find(RolePermission, { where: { menu_id: menu.id } });
      await entityManager.remove(role_permission);
    });

    return true;
  }
}
