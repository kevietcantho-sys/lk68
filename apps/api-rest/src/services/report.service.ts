import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { User } from 'src/models/User';
import { DepositOrder } from 'src/models/DepositOrder';
import { WithdrawOrder } from 'src/models/WithdrawOrder';
import { UserBet } from 'src/models/UserBet';
import { GameRound } from 'src/models/GameRound';
import { DepositOrderStatus } from 'src/constants/DepositOrderStatus';
import { WithdrawOrderStatus } from 'src/constants/WithdrawOrderStatus';
import moment from 'moment';
import Decimal from 'decimal.js';
import { GameRoundStatus } from 'src/constants/GameRoundStatus';

@Injectable()
export class ReportService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(DepositOrder)
    private readonly depositOrderRepository: Repository<DepositOrder>,
    @InjectRepository(WithdrawOrder)
    private readonly withdrawOrderRepository: Repository<WithdrawOrder>,
    @InjectRepository(UserBet)
    private readonly userBetRepository: Repository<UserBet>,
    @InjectRepository(GameRound)
    private readonly gameRoundRepository: Repository<GameRound>,
  ) {}

  /**
   * Get new users report data
   */
  async getNewUsersReport(startDate: Date | null, endDate: Date | null) {
    const queryBuilder = this.userRepository
      .createQueryBuilder('user')
      .select('DATE(user.created_at)', 'date')
      .addSelect('COUNT(*)', 'count');

    if (startDate && endDate) {
      queryBuilder.where('user.created_at >= :startDate AND user.created_at < :endDate', {
        startDate,
        endDate,
      });
    }

    queryBuilder
      .andWhere('user.is_del = 0')
      .groupBy('DATE(user.created_at)')
      .orderBy('date', 'DESC');

    const dailyData = await queryBuilder.getRawMany();

    // Format date
    const formattedData = dailyData.map(item => ({
      ...item,
      date: moment(item.date).format('YYYY-MM-DD')
    }));

    // Calculate total
    const totalQueryBuilder = this.userRepository
      .createQueryBuilder('user')
      .select('COUNT(*)', 'total');

    if (startDate && endDate) {
      totalQueryBuilder.where('user.created_at >= :startDate AND user.created_at < :endDate', {
        startDate,
        endDate,
      });
    }

    totalQueryBuilder.andWhere('user.is_del = 0');

    const totalResult = await totalQueryBuilder.getRawOne();

    return {
      daily_data: formattedData.map(item => ({
        date: item.date,
        count: parseInt(item.count),
      })),
      total: parseInt(totalResult?.total || '0'),
    };
  }

  /**
   * Get deposits report data
   */
  async getDepositsReport(startDate: Date | null, endDate: Date | null) {
    const queryBuilder = this.depositOrderRepository
      .createQueryBuilder('deposit')
      .select('DATE(deposit.created_at)', 'date')
      .addSelect('COUNT(DISTINCT deposit.user_id)', 'user_count')
      .addSelect('SUM(deposit.amount)', 'total_amount');

    if (startDate && endDate) {
      queryBuilder.where('deposit.created_at >= :startDate AND deposit.created_at < :endDate', {
        startDate,
        endDate,
      });
    }

    queryBuilder
      .andWhere('deposit.status = :status', { status: DepositOrderStatus.SUCCESS })
      .groupBy('DATE(deposit.created_at)')
      .orderBy('date', 'DESC');

    const dailyData = await queryBuilder.getRawMany();

    // Format date
    const formattedData = dailyData.map(item => ({
      ...item,
      date: moment(item.date).format('YYYY-MM-DD')
    }));

    // Calculate total
    const totalQueryBuilder = this.depositOrderRepository
      .createQueryBuilder('deposit')
      .select('SUM(deposit.amount)', 'total_amount');

    if (startDate && endDate) {
      totalQueryBuilder.where('deposit.created_at >= :startDate AND deposit.created_at < :endDate', {
        startDate,
        endDate,
      });
    }

    totalQueryBuilder.andWhere('deposit.status = :status', { status: DepositOrderStatus.SUCCESS });

    const totalResult = await totalQueryBuilder.getRawOne();

    return {
      daily_data: formattedData.map(item => ({
        date: item.date,
        user_count: parseInt(item.user_count),
        total_amount: parseFloat(item.total_amount || '0'),
      })),
      total_amount: parseFloat(totalResult?.total_amount || '0'),
    };
  }

  /**
   * Get withdrawals report data
   */
  async getWithdrawalsReport(startDate: Date | null, endDate: Date | null) {
    const queryBuilder = this.withdrawOrderRepository
      .createQueryBuilder('withdraw')
      .select('DATE(withdraw.created_at)', 'date')
      .addSelect('COUNT(DISTINCT withdraw.user_id)', 'user_count')
      .addSelect('SUM(withdraw.amount)', 'total_amount');

    if (startDate && endDate) {
      queryBuilder.where('withdraw.created_at >= :startDate AND withdraw.created_at < :endDate', {
        startDate,
        endDate,
      });
    }

    queryBuilder
      .andWhere('withdraw.status = :status', { status: WithdrawOrderStatus.SUCCESS })
      .groupBy('DATE(withdraw.created_at)')
      .orderBy('date', 'DESC');

    const dailyData = await queryBuilder.getRawMany();

    // Format date
    const formattedData = dailyData.map(item => ({
      ...item,
      date: moment(item.date).format('YYYY-MM-DD')
    }));

    // Calculate total
    const totalQueryBuilder = this.withdrawOrderRepository
      .createQueryBuilder('withdraw')
      .select('SUM(withdraw.amount)', 'total_amount');

    if (startDate && endDate) {
      totalQueryBuilder.where('withdraw.created_at >= :startDate AND withdraw.created_at < :endDate', {
        startDate,
        endDate,
      });
    }

    totalQueryBuilder.andWhere('withdraw.status = :status', { status: WithdrawOrderStatus.SUCCESS });

    const totalResult = await totalQueryBuilder.getRawOne();

    return {
      daily_data: formattedData.map(item => ({
        date: item.date,
        user_count: parseInt(item.user_count),
        total_amount: parseFloat(item.total_amount || '0'),
      })),
      total_amount: parseFloat(totalResult?.total_amount || '0'),
    };
  }

  /**
   * Get bets report data
   */
  async getBetsReport(startDate: Date | null, endDate: Date | null) {
    const queryBuilder = this.userBetRepository
      .createQueryBuilder('bet')
      .select('DATE(bet.created_at)', 'date')
      .addSelect('COUNT(DISTINCT bet.user_id)', 'user_count')
      .addSelect('SUM(bet.bet_amount)', 'total_bet_amount')
      .addSelect('SUM(bet.actual_win)', 'total_win_amount')
      .addSelect('SUM(bet.actual_loss)', 'total_loss_amount');

    if (startDate && endDate) {
      queryBuilder.where('bet.created_at >= :startDate AND bet.created_at < :endDate', {
        startDate,
        endDate,
      });
    }

    queryBuilder
      .groupBy('DATE(bet.created_at)')
      .orderBy('date', 'DESC');

    const dailyData = await queryBuilder.getRawMany();

    // Format date
    const formattedData = dailyData.map(item => ({
      ...item,
      date: moment(item.date).format('YYYY-MM-DD')
    }));

    // Calculate totals
    const totalQueryBuilder = this.userBetRepository
      .createQueryBuilder('bet')
      .select('SUM(bet.bet_amount)', 'total_bet_amount')
      .addSelect('SUM(bet.actual_win)', 'total_win_amount')
      .addSelect('SUM(bet.actual_loss)', 'total_loss_amount');

    if (startDate && endDate) {
      totalQueryBuilder.where('bet.created_at >= :startDate AND bet.created_at < :endDate', {
        startDate,
        endDate,
      });
    }

    const totalResult = await totalQueryBuilder.getRawOne();

    return {
      daily_data: formattedData.map(item => ({
        date: item.date,
        user_count: parseInt(item.user_count),
        total_bet_amount: parseFloat(item.total_bet_amount || '0'),
        total_win_amount: parseFloat(item.total_win_amount || '0'),
        total_loss_amount: parseFloat(item.total_loss_amount || '0'),
      })),
      total_bet_amount: parseFloat(totalResult?.total_bet_amount || '0'),
      total_win_amount: parseFloat(totalResult?.total_win_amount || '0'),
      total_loss_amount: parseFloat(totalResult?.total_loss_amount || '0'),
    };
  }

  /**
   * Get platform P&L report data
   */
  async getPlatformPnlReport(startDate: Date | null, endDate: Date | null) {
    const queryBuilder = this.gameRoundRepository
      .createQueryBuilder('round')
      .select('DATE(round.created_at)', 'date')
      .addSelect('SUM(round.total_win_amount)', 'total_win_amount')
      .addSelect('SUM(round.total_loss_amount)', 'total_loss_amount');

    if (startDate && endDate) {
      queryBuilder.where('round.created_at >= :startDate AND round.created_at < :endDate', {
        startDate,
        endDate,
      });
    }

    queryBuilder
      .andWhere('round.status = :status', { status: GameRoundStatus.FINISHED })
      .groupBy('DATE(round.created_at)')
      .orderBy('date', 'DESC');

    const dailyData = await queryBuilder.getRawMany();

    // Format date
    const formattedData = dailyData.map(item => ({
      ...item,
      date: moment(item.date).format('YYYY-MM-DD')
    }));

    // Calculate totals
    const totalQueryBuilder = this.gameRoundRepository
      .createQueryBuilder('round')
      .select('SUM(round.total_win_amount)', 'total_win_amount')
      .addSelect('SUM(round.total_loss_amount)', 'total_loss_amount');

    if (startDate && endDate) {
      totalQueryBuilder.where('round.created_at >= :startDate AND round.created_at < :endDate', {
        startDate,
        endDate,
      });
    }

    totalQueryBuilder.andWhere('round.status = :status', { status: GameRoundStatus.FINISHED });

    const totalResult = await totalQueryBuilder.getRawOne();
    const totalWinDec = new Decimal(totalResult?.total_win_amount || 0);
    const totalLossDec = new Decimal(totalResult?.total_loss_amount || 0);

    return {
      daily_data: formattedData.map(item => {
        const winAmountDec = new Decimal(item.total_win_amount || 0);
        const lossAmountDec = new Decimal(item.total_loss_amount || 0);
        return {
          date: item.date,
          platform_profit: lossAmountDec.minus(winAmountDec).toNumber(),
        };
      }),
      total_platform_profit: totalLossDec.minus(totalWinDec).toNumber(),
    };
  }
}
