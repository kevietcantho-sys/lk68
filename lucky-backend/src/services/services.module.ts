import { JwtModule } from '@nestjs/jwt';
import { AdminService } from './admin.service';
import { AuthService } from './auth.service';
import { Global, Module, Provider } from '@nestjs/common';
import { ApiConfigService } from 'src/shared/api-config.service';
import { JwtStrategy } from './jwt.strategy';
import { UserService } from './user.service';
import { MenuService } from './menu.service';
import { RoleService } from './role.service';
import { KeyValueService } from './keyValue.service';
import { AdminLogService } from './adminLog.service';
import { GameService } from './game.service';
import { OtpService } from './otp.service';
import { LiveService } from './live.service';
import { ModelsModule } from 'src/models/models.module';
import { MailService } from 'src/services/mail.service';
import { WalletService } from './wallet.service';
import { BestpayService } from './bestpay.service';
import { RubikpayService } from './rubikpay.service';
import { AnnouncementService } from './announcement.service';
import { DashboardService } from './dashboard.service';
import { ReportService } from './report.service';
import { CustomerServiceService } from './customerService.service';
import { RedisLockService } from './redis-lock.service';
import { OnlineUserService } from './online-user.service';
import { BannerService } from './banner.service';
import { SmsAnchorService } from './smsAnchor.service';
import { TermsService } from './terms.service';
import { SmsEngageService } from './smsEngage.service';

const providers: Provider[] = [
  AdminService,
  AuthService,
  JwtStrategy,
  UserService,
  MenuService,
  RoleService,
  KeyValueService,
  AdminLogService,
  GameService,
  MailService,
  OtpService,
  LiveService,
  WalletService,
  BestpayService,
  RubikpayService,
  AnnouncementService,
  DashboardService,
  ReportService,
  CustomerServiceService,
  RedisLockService,
  OnlineUserService,
  BannerService,
  SmsAnchorService,
  SmsEngageService,
  OtpService,
  TermsService,
];

@Global()
@Module({
  imports: [
    JwtModule.registerAsync({
      useFactory: async (configService: ApiConfigService) => configService.jwtConfig,
      inject: [ApiConfigService],
    }),
    ModelsModule,
  ],
  providers: providers,
  exports: providers,
})
export class ServicesModule {}
