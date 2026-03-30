import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, MoreThanOrEqual } from 'typeorm';
import { User } from 'src/models/User';
import { UserBet } from 'src/models/UserBet';
import { GameRound } from 'src/models/GameRound';
import { DepositOrder } from 'src/models/DepositOrder';
import { WithdrawOrder } from 'src/models/WithdrawOrder';
import { Table } from 'src/models/Table';
import { DepositOrderStatus } from 'src/constants/DepositOrderStatus';
import { WithdrawOrderStatus } from 'src/constants/WithdrawOrderStatus';
import moment from 'moment';
import Decimal from 'decimal.js';
import { OnlineUserService } from './online-user.service';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(UserBet)
    private readonly userBetRepository: Repository<UserBet>,
    @InjectRepository(GameRound)
    private readonly gameRoundRepository: Repository<GameRound>,
    @InjectRepository(DepositOrder)
    private readonly depositOrderRepository: Repository<DepositOrder>,
    @InjectRepository(WithdrawOrder)
    private readonly withdrawOrderRepository: Repository<WithdrawOrder>,
    @InjectRepository(Table)
    private readonly tableRepository: Repository<Table>,
    private readonly onlineUserService: OnlineUserService,
  ) {}

  /**
   * 获取Dashboard总览数据
   */
  async getDashboardOverview() {
    const today = moment().startOf('day').toDate();
    const yesterday = moment().subtract(1, 'day').startOf('day').toDate();
    const tomorrow = moment().add(1, 'day').startOf('day').toDate();

    // 并发查询所有数据
    const [
      todayNewUsers,
      yesterdayNewUsers,
      todayActiveUsers,
      yesterdayActiveUsers,
      todayBettingUsers,
      yesterdayBettingUsers,
      todayProfit,
      yesterdayProfit,
      todayBetStats,
      yesterdayBetStats,
      todayDeposit,
      yesterdayDeposit,
      todayWithdraw,
      yesterdayWithdraw,
      tableStats,
      currentOnlineUsers,
    ] = await Promise.all([
      // 今日新增用户
      this.userRepository.count({
        where: { created_at: Between(today, tomorrow), is_del: 0 },
      }),
      // 昨日新增用户
      this.userRepository.count({
        where: { created_at: Between(yesterday, today), is_del: 0 },
      }),
      // 今日活跃用户（今天登录过）
      this.userRepository.count({
        where: { last_login_at: MoreThanOrEqual(today), is_del: 0 },
      }),
      // 昨日活跃用户
      this.userRepository.count({
        where: {
          last_login_at: Between(yesterday, today),
          is_del: 0
        },
      }),
      // 今日投注用户数（去重）
      this.userBetRepository
        .createQueryBuilder('bet')
        .select('COUNT(DISTINCT bet.user_id)', 'count')
        .where('bet.bet_time >= :today', { today })
        .getRawOne(),
      // 昨日投注用户数
      this.userBetRepository
        .createQueryBuilder('bet')
        .select('COUNT(DISTINCT bet.user_id)', 'count')
        .where('bet.bet_time >= :yesterday AND bet.bet_time < :today', { yesterday, today })
        .getRawOne(),
      // 今日平台盈亏（输额-赢额）
      this.gameRoundRepository
        .createQueryBuilder('round')
        .select('SUM(round.total_win_amount)', 'totalWin')
        .addSelect('SUM(round.total_loss_amount)', 'totalLoss')
        .where('round.created_at >= :today', { today })
        .getRawOne(),
      // 昨日平台盈亏
      this.gameRoundRepository
        .createQueryBuilder('round')
        .select('SUM(round.total_win_amount)', 'totalWin')
        .addSelect('SUM(round.total_loss_amount)', 'totalLoss')
        .where('round.created_at >= :yesterday AND round.created_at < :today', { yesterday, today })
        .getRawOne(),
      // 今日投注金额
      this.userBetRepository
        .createQueryBuilder('bet')
        .select('SUM(bet.bet_amount)', 'amount')
        .where('bet.bet_time >= :today', { today })
        .getRawOne(),
      // 昨日投注金额
      this.userBetRepository
        .createQueryBuilder('bet')
        .select('SUM(bet.bet_amount)', 'amount')
        .where('bet.bet_time >= :yesterday AND bet.bet_time < :today', { yesterday, today })
        .getRawOne(),
      // 今日充值金额
      this.depositOrderRepository
        .createQueryBuilder('order')
        .select('SUM(order.amount)', 'amount')
        .where('order.created_at >= :today', { today })
        .andWhere('order.status = :status', { status: DepositOrderStatus.SUCCESS })
        .getRawOne(),
      // 昨日充值金额
      this.depositOrderRepository
        .createQueryBuilder('order')
        .select('SUM(order.amount)', 'amount')
        .where('order.created_at >= :yesterday AND order.created_at < :today', { yesterday, today })
        .andWhere('order.status = :status', { status: DepositOrderStatus.SUCCESS })
        .getRawOne(),
      // 今日提现金额
      this.withdrawOrderRepository
        .createQueryBuilder('order')
        .select('SUM(order.amount)', 'amount')
        .where('order.created_at >= :today', { today })
        .andWhere('order.status = :status', { status: WithdrawOrderStatus.SUCCESS })
        .getRawOne(),
      // 昨日提现金额
      this.withdrawOrderRepository
        .createQueryBuilder('order')
        .select('SUM(order.amount)', 'amount')
        .where('order.created_at >= :yesterday AND order.created_at < :today', { yesterday, today })
        .andWhere('order.status = :status', { status: WithdrawOrderStatus.SUCCESS })
        .getRawOne(),
      // 各桌台统计
      this.getTableStats(today),
      // 当前在线用户总数
      this.onlineUserService.getCurrentTotalOnlineUsers(),
    ]);

    const todayLossDec = new Decimal(todayProfit?.totalLoss || 0);
    const todayWinDec = new Decimal(todayProfit?.totalWin || 0);
    const yesterdayLossDec = new Decimal(yesterdayProfit?.totalLoss || 0);
    const yesterdayWinDec = new Decimal(yesterdayProfit?.totalWin || 0);

    const todayProfitValue = todayLossDec.minus(todayWinDec).toNumber();
    const yesterdayProfitValue = yesterdayLossDec.minus(yesterdayWinDec).toNumber();

    return {
      // 用户数据
      users: {
        today_new: todayNewUsers,
        yesterday_new: yesterdayNewUsers,
        today_active: todayActiveUsers,
        yesterday_active: yesterdayActiveUsers,
        today_betting: parseInt(todayBettingUsers?.count || '0'),
        yesterday_betting: parseInt(yesterdayBettingUsers?.count || '0'),
        online_current: currentOnlineUsers,
      },
      // 平台盈亏（输额-赢额）
      profit: {
        today: todayProfitValue,
        yesterday: yesterdayProfitValue,
      },
      // 投注数据
      bets: {
        today_amount: parseFloat(todayBetStats?.amount || '0'),
        yesterday_amount: parseFloat(yesterdayBetStats?.amount || '0'),
      },
      // 充值数据
      deposits: {
        today_amount: parseFloat(todayDeposit?.amount || '0'),
        yesterday_amount: parseFloat(yesterdayDeposit?.amount || '0'),
      },
      // 提现数据
      withdraws: {
        today_amount: parseFloat(todayWithdraw?.amount || '0'),
        yesterday_amount: parseFloat(yesterdayWithdraw?.amount || '0'),
      },
      // 桌台数据
      tables: tableStats,
    };
  }

  /**
   * 获取在线用户趋势数据
   */
  async getOnlineUserTrend(hours: number) {
    return this.onlineUserService.getHourlyTrend(hours);
  }

  /**
   * 获取各桌台状态统计
   */
  private async getTableStats(today: Date) {
    // 获取所有桌台
    const tables = await this.tableRepository.find({
      relations: ['gameType'],
    });

    const tableIds = tables.map(t => t.id);

    if (tableIds.length === 0) {
      return [];
    }

    // 获取今日各桌台的游戏局统计
    const roundStats = await this.gameRoundRepository
      .createQueryBuilder('round')
      .select('round.table_id', 'tableId')
      .addSelect('COUNT(*)', 'roundCount')
      .addSelect('SUM(round.total_bet_amount)', 'totalBetAmount')
      .addSelect('SUM(round.total_win_amount)', 'totalWinAmount')
      .addSelect('SUM(round.total_loss_amount)', 'totalLossAmount')
      .where('round.table_id IN (:...tableIds)', { tableIds })
      .andWhere('round.created_at >= :today', { today })
      .groupBy('round.table_id')
      .getRawMany();

    // 获取今日各桌台的投注用户数
    const userStats = await this.userBetRepository
      .createQueryBuilder('bet')
      .select('bet.table_id', 'tableId')
      .addSelect('COUNT(DISTINCT bet.user_id)', 'userCount')
      .where('bet.table_id IN (:...tableIds)', { tableIds })
      .andWhere('bet.bet_time >= :today', { today })
      .groupBy('bet.table_id')
      .getRawMany();

    // 组装数据
    return tables.map(table => {
      const roundStat = roundStats.find(r => r.tableId === table.id);
      const userStat = userStats.find(u => u.tableId === table.id);

      const totalBetAmount = new Decimal(roundStat?.totalBetAmount || 0).toNumber();
      const totalWinDec = new Decimal(roundStat?.totalWinAmount || 0);
      const totalLossDec = new Decimal(roundStat?.totalLossAmount || 0);
      const userProfit = totalWinDec.minus(totalLossDec); // 用户总盈亏（赢额-输额，正数表示赢，负数表示输）

      return {
        table_id: table.id,
        table_name: table.name,
        game_type: table.gameType?.name || '',
        game_type_code: table.game_type_code,
        round_count: parseInt(roundStat?.roundCount || '0'),
        user_count: parseInt(userStat?.userCount || '0'),
        total_bet_amount: totalBetAmount,
        user_profit: userProfit.toNumber(),
        platform_profit: userProfit.negated().toNumber(), // 平台盈亏（用户盈亏的相反数）
      };
    })
  }

  /**
   * 获取历史趋势数据
   * @param days 天数（7/15/30）
   */
  async getTrendData(days: number = 7) {
    const result = [];
    const today = moment().startOf('day');

    // 获取过去N天的数据
    for (let i = days - 1; i >= 0; i--) {
      const date = moment(today).subtract(i, 'days');
      const dateStart = date.toDate();
      const dateEnd = moment(date).add(1, 'day').toDate();

      // 查询当天的投注金额
      const betStats = await this.userBetRepository
        .createQueryBuilder('bet')
        .select('SUM(bet.bet_amount)', 'amount')
        .where('bet.bet_time >= :dateStart AND bet.bet_time < :dateEnd', { dateStart, dateEnd })
        .getRawOne();

      // 查询当天的平台盈亏
      const profitStats = await this.gameRoundRepository
        .createQueryBuilder('round')
        .select('SUM(round.total_win_amount)', 'totalWin')
        .addSelect('SUM(round.total_loss_amount)', 'totalLoss')
        .where('round.created_at >= :dateStart AND round.created_at < :dateEnd', { dateStart, dateEnd })
        .getRawOne();

      const totalLossDec = new Decimal(profitStats?.totalLoss || 0);
      const totalWinDec = new Decimal(profitStats?.totalWin || 0);

      result.push({
        date: date.format('MM-DD'),
        bet_amount: new Decimal(betStats?.amount || 0).toNumber(),
        platform_profit: totalLossDec.minus(totalWinDec).toNumber(),
      });
    }

    return result;
  }

}
