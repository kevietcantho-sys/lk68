import { Injectable, Logger } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Menu } from "src/models/Menu";
import { Role } from "src/models/Role";
import { RolePermission } from "src/models/RolePermission";
import { EntityManager, In, Not, Repository } from "typeorm";

@Injectable()
export class RoleService {
  private readonly logger = new Logger(RoleService.name);

  constructor(
    @InjectRepository(Role)
    private roleRepository: Repository<Role>,
  ) { }

  // 获取所有角色
  async getAllRole() {
    return await this.roleRepository.find();
  }

  // 获取角色列表
  async getRoleList(page: number, limit: number) {
    const data = await this.roleRepository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      order: { id: "ASC" },
      relations: ["role_permission"]
    });

    return {
      data: data[0],
      total: data[1],
    };
  }

  // 更新或创建角色
  async saveRole(id: number, name: string, menu_ids: number[]) {
    let role_entity = null;
    if (id) {
      role_entity = await this.roleRepository.findOneOrFail({ where: { id: id } });
    } else {
      role_entity = new Role();
    }
    role_entity.name = name;

    return await this.roleRepository.manager.transaction(async (entityManager: EntityManager) => {
      const role = await entityManager.save(role_entity);

      // 保存角色权限
      const role_permission = await entityManager.find(RolePermission, { where: { role_id: role.id, menu_id: Not(In(menu_ids)) } });
      await entityManager.remove(role_permission);
      for (let i in menu_ids) {
        await entityManager.findOneOrFail(Menu, { where: { id: menu_ids[i] } });

        let role_permission_entity = await entityManager.findOne(RolePermission, { where: { role_id: role.id, menu_id: menu_ids[i] } });
        if (!role_permission_entity) {
          role_permission_entity = new RolePermission();
          role_permission_entity.role_id = role.id;
          role_permission_entity.menu_id = menu_ids[i];
          await entityManager.save(role_permission_entity);
        }
      }

      return role;
    });
  }

  // 删除角色
  async deleteRole(id: number) {
    await this.roleRepository.manager.transaction(async (entityManager: EntityManager) => {
      const role = await entityManager.findOneOrFail(Role, { where: { id: id } });
      await entityManager.remove(role);

      // 删除角色权限
      const role_permission = await entityManager.find(RolePermission, { where: { role_id: role.id } });
      await entityManager.remove(role_permission);
    });

    return true;
  }
}
