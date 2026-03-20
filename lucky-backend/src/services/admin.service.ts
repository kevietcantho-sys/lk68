import { Injectable, Logger } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { APIException } from "src/exceptions";
import { Admin } from "src/models/Admin";
import { AdminPermission } from "src/models/AdminPermission";
import { AdminRole } from "src/models/AdminRole";
import { Menu } from "src/models/Menu";
import { Role } from "src/models/Role";
import { Table } from "src/models/Table";
import { generateHash, validateHash } from "src/utils/hash";
import { EntityManager, In, Not, Repository } from "typeorm";

@Injectable()
export class AdminService {
  private readonly logger = new Logger(AdminService.name);

  constructor(
    @InjectRepository(Admin)
    private adminRepository: Repository<Admin>,
    @InjectRepository(AdminPermission)
    private adminPermissionRepository: Repository<AdminPermission>,
    @InjectRepository(AdminRole)
    private adminRoleRepository: Repository<AdminRole>,
    @InjectRepository(Table)
    private tableRepository: Repository<Table>,
  ) { }

  // 按ID获取管理员
  async getAdminById(id: number) {
    return await this.adminRepository.findOne({
      where: { id: id }
    });
  }

  // 按账号获取管理员
  async getAdminByUsername(username: string) {
    return await this.adminRepository.findOne({
      where: { username: username }
    });
  }

  // 获取管理员信息
  async getAdminInfo(id: number) {
    const admin = await this.adminRepository.findOneOrFail({
      where: { id: id },
      relations: ['table'],
    });

    const permissions: string[] = [];
    if (admin.username === "admin") {
      permissions.push("all");
    } else {
      // 管理员权限
      const admin_permissions = await this.adminPermissionRepository.find({
        where: {
          admin_id: admin.id
        },
        relations: ["menu"]
      });
      admin_permissions.forEach(item => {
        if (item.menu && !permissions.includes(item.menu.route)) {
          permissions.push(item.menu.route)
        }
      });

      // 管理员角色
      const admin_roles = await this.adminRoleRepository.find({
        where: {
          admin_id: admin.id
        },
        relations: ["role.role_permission.menu"]
      });
      admin_roles.forEach(item => {
        if (item.role) {
          const role_permissions = item.role.role_permission;
          for (let i in role_permissions) {
            if (role_permissions[i].menu && !permissions.includes(role_permissions[i].menu.route)) {
              permissions.push(role_permissions[i].menu.route)
            }
          }
        }
      });
    }

    return {
      user: admin,
      permissions: permissions
    }
  }

  // 修改管理员密码
  async changeAdminPassword(id: number, password_old: string, password_new: string) {
    const admin = await this.adminRepository.findOneOrFail({
      where: { id: id }
    });

    const is_password_valid = await validateHash(password_old, admin.password);
    if (!is_password_valid) {
      throw new APIException("Invalid old password");
    }

    admin.password = generateHash(password_new);
    await this.adminRepository.save(admin);

    return true;
  }

  // 获取管理员列表
  async getAdminList(page: number, limit: number) {
    const data = await this.adminRepository.findAndCount({
      select: ["id", "username", "created_at", "updated_at", "table_id", "allow_change_odds_trigger"],
      skip: (page - 1) * limit,
      take: limit,
      order: { id: "ASC" },
      relations: ["admin_permission", "admin_role.role", "table"]
    });

    return {
      data: data[0],
      total: data[1],
    };
  }

  // 更新或创建管理员
  async saveAdmin(
    id: number,
    username: string,
    password: string,
    menu_ids: number[],
    role_ids: number[],
    tableId?: number,
    allowChangeOddsTrigger = false,
  ) {
    let admin_entity = null;
    if (id) {
      admin_entity = await this.adminRepository.findOneOrFail({ where: { id: id } });
    } else {
      admin_entity = new Admin();
      admin_entity.password = generateHash("123456")
    }
    admin_entity.username = username;
    admin_entity.table_id = tableId || null;
    admin_entity.allow_change_odds_trigger = allowChangeOddsTrigger ? 1 : 0;
    if (password) admin_entity.password = generateHash(password);

    return await this.adminRepository.manager.transaction(async (entityManager: EntityManager) => {
      const admin = await entityManager.save(admin_entity);

      // 保存管理员权限
      const admin_permission = await entityManager.find(AdminPermission, { where: { admin_id: admin.id, menu_id: Not(In(menu_ids)) } });
      await entityManager.remove(admin_permission);
      for (let i in menu_ids) {
        await entityManager.findOneOrFail(Menu, { where: { id: menu_ids[i] } });

        let admin_permission_entity = await entityManager.findOne(AdminPermission, { where: { admin_id: admin.id, menu_id: menu_ids[i] } });
        if (!admin_permission_entity) {
          admin_permission_entity = new AdminPermission();
          admin_permission_entity.admin_id = admin.id;
          admin_permission_entity.menu_id = menu_ids[i];
          await entityManager.save(admin_permission_entity);
        }
      }

      // 保存管理员角色
      const admin_role = await entityManager.find(AdminRole, { where: { admin_id: admin.id, role_id: Not(In(role_ids)) } });
      await entityManager.remove(admin_role);
      for (let i in role_ids) {
        await entityManager.findOneOrFail(Role, { where: { id: role_ids[i] } });

        let admin_role_entity = await entityManager.findOne(AdminRole, { where: { admin_id: admin.id, role_id: role_ids[i] } });
        if (!admin_role_entity) {
          admin_role_entity = new AdminRole();
          admin_role_entity.admin_id = admin.id;
          admin_role_entity.role_id = role_ids[i];
          await entityManager.save(admin_role_entity);
        }
      }

      return admin;
    });
  }

  // 删除管理员
  async deleteAdmin(id: number) {
    await this.adminRepository.manager.transaction(async (entityManager: EntityManager) => {
      const admin = await entityManager.findOneOrFail(Admin, { where: { id: id } });
      await entityManager.remove(admin);

      // 删除管理员权限
      const admin_permission = await entityManager.find(AdminPermission, { where: { admin_id: id } });
      await entityManager.remove(admin_permission);

      // 删除管理员角色
      const admin_role = await entityManager.find(AdminRole, { where: { admin_id: id } });
      await entityManager.remove(admin_role);
    });

    return true;
  }
}
