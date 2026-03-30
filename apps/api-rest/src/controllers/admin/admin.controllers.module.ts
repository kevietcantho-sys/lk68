import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AdminController } from './admin.controller';
import { MenuController } from './menu.controller';
import { RoleController } from './role.controller';
import { UserController } from './user.controller';
import { KeyValueController } from './keyValue.controller';
import { DashboardController } from './dashboard.controller';
import { ReportController } from './report.controller';
import { AdminLogController } from './admin-log.controller';
import { CustomerServiceController } from './customer-service.controller';
import { BannerAdminController } from './banner.controller';

@Module({
  imports: [],
  controllers: [
    AuthController,
    AdminController,
    MenuController,
    RoleController,
    UserController,
    KeyValueController,
    DashboardController,
    ReportController,
    AdminLogController,
    CustomerServiceController,
    BannerAdminController,
  ],
  providers: [],
})
export class AdminControllersModule { }
