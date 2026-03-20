import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthController } from './auth.controller';
import { ConfigController } from './config.controller';
import { UserController } from './user.controller';
import { UploadController } from './upload.controller';
import { TestController } from './test.controller';
import { LiveController } from './live.controller';
import { WalletController } from './wallet.controller';
import { GameController } from './game.controller';
import { CallbackController } from './callback.controller';
import { AdminGameController } from './admin/game.controller';
import { AdminWalletController } from './admin/wallet.controller';
import { AnnouncementController } from './announcement.controller';
import { AnnouncementAdminController } from './admin/announcement.controller';
import { BetOption } from 'src/models/BetOption';
import { GameRound } from 'src/models/GameRound';
import { Table } from 'src/models/Table';
import { CustomerServicePublicController } from './customer-service.controller';
import { BannerController } from './banner.controller';
import { TermsController } from './terms.controller';
import { TermsAdminController } from './admin/terms.controller';
import { OtpController } from './otp.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([BetOption, GameRound, Table]),
  ],
  controllers: [
    AuthController,
    UserController,
    ConfigController,
    UploadController,
    TestController,
    LiveController,
    WalletController,
    GameController,
    CallbackController,
    AdminGameController,
    AdminWalletController,
    AnnouncementController,
    AnnouncementAdminController,
    CustomerServicePublicController,
    BannerController,
    TermsController,
    TermsAdminController,
    OtpController,
  ],
  providers: [],
})
export class ControllersModule { }
