import { Controller, Get, Query } from '@nestjs/common';
import { AuthAdmin } from 'src/decorators';
import { DashboardService } from 'src/services/dashboard.service';

@Controller('/admin/dashboard')
export class DashboardController {
  constructor(private dashboardService: DashboardService) {}

  /**
   * 获取Dashboard总览数据
   * GET /admin/dashboard/overview
   */
  @Get('overview')
  @AuthAdmin()
  async getOverview() {
    return await this.dashboardService.getDashboardOverview();
  }

  /**
   * 获取盈亏趋势数据
   * GET /admin/dashboard/pnl-trend?days=7
   */
  @Get('pnl-trend')
  @AuthAdmin()
  async getPnlTrend(@Query('days') days: string) {
    const daysNum = parseInt(days) || 7;
    // 限制在 7/15/30 之间
    const validDays = [7, 15, 30].includes(daysNum) ? daysNum : 7;
    return await this.dashboardService.getTrendData(validDays);
  }

  /**
   * 获取在线用户趋势数据
   * GET /admin/dashboard/online-users/trend?hours=24
   */
  @Get('online-users/trend')
  @AuthAdmin()
  async getOnlineUsersTrend(@Query('hours') hours: string, @Query('days') days: string) {
    const parsedDays = parseInt(days, 10);
    const parsedHours = parseInt(hours, 10);

    let finalHours = 24;

    if (!Number.isNaN(parsedDays) && [1, 7, 15].includes(parsedDays)) {
      finalHours = parsedDays * 24;
    } else if (!Number.isNaN(parsedHours)) {
      finalHours = parsedHours;
    }

    finalHours = Math.min(Math.max(finalHours, 1), 360);

    return await this.dashboardService.getOnlineUserTrend(finalHours);
  }
}
