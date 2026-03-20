import { Controller, Get, Post, Body, Query, Param } from '@nestjs/common';
import { GameService, CreateGameRoundDto, CockfightResultDto, SicboResultDto } from 'src/services/game.service';
import { PubSubService } from 'src/pubsub/pubsub.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BetOption } from 'src/models/BetOption';
import { Auth, AuthUser } from 'src/decorators';
import { User } from 'src/models/User';

@Controller('/game')
export class GameController {

  constructor(
    private gameService: GameService,
    private readonly pubsub: PubSubService,
    @InjectRepository(BetOption)
    private readonly betOptionRepository: Repository<BetOption>,
  ) {}

  /**
   * 获取活跃桌子列表
   */
  @Get('/tables')
  async getActiveTables(@Query('type') type?: string) {
    return await this.gameService.getActiveTables(type);
  }

  /**
   * 获取历史回合
   */
  @Get('/rounds/past')
  async getPastRounds(
    @Query('tableId') tableId?: number,
    @Query('limit') limit?: number,
    @Query('page') page?: number,
  ) {
    const parsedLimit = limit ? Number(limit) : undefined;
    const parsedPage = page ? Number(page) : undefined;
    return await this.gameService.getPastRounds(tableId ? Number(tableId) : undefined, parsedLimit || 10, parsedPage || 1);
  }

  /**
   * 获取用户投注记录
   */
  @Get('/user-bets')
  @Auth()
  async getUserBets(
    @AuthUser() user: User,
    @Query('table_id') tableId?: number,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('game_type_code') gameTypeCode?: string,
    @Query('time_range') timeRange?: string,
    @Query('status') status?: string,
    @Query('table_ids') tableIds?: string,
  ) {
    return await this.gameService.getUserBets(user.id, page, limit, tableId, gameTypeCode, timeRange, status, tableIds);
  }
}
