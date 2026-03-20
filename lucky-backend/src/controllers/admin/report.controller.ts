import { Controller, Get, Query } from '@nestjs/common';
import { ReportService } from 'src/services/report.service';
import { AuthAdmin } from 'src/decorators';
import moment from 'moment';

@Controller('admin/report')
export class ReportController {
  constructor(private readonly reportService: ReportService) {}

  /**
   * Get new users report
   */
  @Get('new-users')
  @AuthAdmin()
  async getNewUsersReport(
    @Query('start_date') startDate?: string,
    @Query('end_date') endDate?: string,
  ) {
    const start = startDate ? moment(startDate).startOf('day').toDate() : null;
    const end = endDate ? moment(endDate).endOf('day').toDate() : null;

    return await this.reportService.getNewUsersReport(start, end);
  }

  /**
   * Get deposits report
   */
  @Get('deposits')
  @AuthAdmin()
  async getDepositsReport(
    @Query('start_date') startDate?: string,
    @Query('end_date') endDate?: string,
  ) {
    const start = startDate ? moment(startDate).startOf('day').toDate() : null;
    const end = endDate ? moment(endDate).endOf('day').toDate() : null;

    return await this.reportService.getDepositsReport(start, end);
  }

  /**
   * Get withdrawals report
   */
  @Get('withdrawals')
  @AuthAdmin()
  async getWithdrawalsReport(
    @Query('start_date') startDate?: string,
    @Query('end_date') endDate?: string,
  ) {
    const start = startDate ? moment(startDate).startOf('day').toDate() : null;
    const end = endDate ? moment(endDate).endOf('day').toDate() : null;

    return await this.reportService.getWithdrawalsReport(start, end);
  }

  /**
   * Get bets report
   */
  @Get('bets')
  @AuthAdmin()
  async getBetsReport(
    @Query('start_date') startDate?: string,
    @Query('end_date') endDate?: string,
  ) {
    const start = startDate ? moment(startDate).startOf('day').toDate() : null;
    const end = endDate ? moment(endDate).endOf('day').toDate() : null;

    return await this.reportService.getBetsReport(start, end);
  }

  /**
   * Get platform P&L report
   */
  @Get('platform-pnl')
  @AuthAdmin()
  async getPlatformPnlReport(
    @Query('start_date') startDate?: string,
    @Query('end_date') endDate?: string,
  ) {
    const start = startDate ? moment(startDate).startOf('day').toDate() : null;
    const end = endDate ? moment(endDate).endOf('day').toDate() : null;

    return await this.reportService.getPlatformPnlReport(start, end);
  }
}
