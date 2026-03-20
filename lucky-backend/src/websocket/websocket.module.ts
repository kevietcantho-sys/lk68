import { Global, Module } from '@nestjs/common';
import { WebsocketGateway } from './websocket.gateway';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Table } from 'src/models/Table';
import { UserWallet } from 'src/models/UserWallet';
import { User } from 'src/models/User';
import { BetOption } from 'src/models/BetOption';
import { GameRound } from 'src/models/GameRound';
import { JwtModule } from '@nestjs/jwt';
import { ApiConfigService } from 'src/shared/api-config.service';
import { ModelsModule } from 'src/models/models.module';

@Global()
@Module({
  imports: [
    JwtModule.registerAsync({
      useFactory: async (configService: ApiConfigService) => configService.jwtConfig,
      inject: [ApiConfigService],
    }),
    ModelsModule,
  ],
  controllers: [],
  providers: [WebsocketGateway],
  exports: [WebsocketGateway],
})
export class WebsocketModule {}
