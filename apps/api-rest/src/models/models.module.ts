import { Admin } from './Admin';
import { Global, Module } from '@nestjs/common';
import { KeyValue } from './KeyValue';
import { User } from './User';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminPermission } from './AdminPermission';
import { Menu } from './Menu';
import { Role } from './Role';
import { RolePermission } from './RolePermission';
import { AdminRole } from './AdminRole';
import { AdminLog } from './AdminLog';
import {UserInvitationLog} from "./UserInvitationLog";
import { GameDealer } from './GameDealer';
import { GameHost } from './GameHost';
import { GameType } from './GameType';
import { Table } from './Table';
import { TableDealer } from './TableDealer';
import { TableHost } from './TableHost';
import { GameRound } from './GameRound';
import { BetOption } from './BetOption';
import { RoundBetOption } from './RoundBetOption';
import { UserBet } from './UserBet';
import { CockfightResult } from './CockfightResult';
import { SicboResult } from './SicboResult';
import { UserWallet } from './UserWallet';
import { UserWalletLog } from './UserWalletLog';
import { Transaction } from './Transaction';
import { UserLoginLog } from './UserLoginLog';
import { PaymentGateway } from './PaymentGateway';
import { DepositOrder } from './DepositOrder';
import { UserBankAccount } from './UserBankAccount';
import { WithdrawOrder } from './WithdrawOrder';
import { Announcement } from './Announcement';
import { AnnouncementTranslation } from './AnnouncementTranslation';
import { LiveRoom } from './LiveRoom';
import { UserPasswordChangeLog } from './UserPasswordChangeLog';
import { UserPasswordResetLog } from './UserPasswordResetLog';
import { AdminWalletAdjustment } from './AdminWalletAdjustment';
import { CustomerService } from './CustomerService';
import { OnlineUserStat } from './OnlineUserStat';
import { Banner } from './Banner';
import { TermsAgreement } from './TermsAgreement';
import { TermsAgreementTranslation } from './TermsAgreementTranslation';
import { TableBetOption } from './TableBetOption';
import { RoundResultAdjustment } from './RoundResultAdjustment';

@Global()
@Module({
  imports: [
    TypeOrmModule.forFeature([
      Admin,
      User,
      KeyValue,
      Menu,
      AdminPermission,
      Role,
      RolePermission,
      AdminRole,
      AdminLog,
      UserInvitationLog,
      GameDealer,
      GameHost,
      GameType,
      Table,
      TableDealer,
      TableHost,
      TableBetOption,
      GameRound,
      BetOption,
      RoundBetOption,
      UserBet,
      CockfightResult,
      SicboResult,
      UserWallet,
      UserWalletLog,
      Transaction,
      UserLoginLog,
      PaymentGateway,
      DepositOrder,
      UserBankAccount,
      WithdrawOrder,
      Announcement,
      AnnouncementTranslation,
      LiveRoom,
      UserPasswordChangeLog,
      UserPasswordResetLog,
      AdminWalletAdjustment,
      CustomerService,
      OnlineUserStat,
      Banner,
      TermsAgreement,
      TermsAgreementTranslation,
      RoundResultAdjustment,
    ]),
  ],
  providers: [],
  exports: [TypeOrmModule],
})
export class ModelsModule {}
