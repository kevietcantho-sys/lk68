import type { Provider } from '@nestjs/common';
import { Global, Module } from '@nestjs/common';

import { ApiConfigService } from './api-config.service';
import { ConfigModule } from '@nestjs/config';

const providers: Provider[] = [
  ApiConfigService,
];

@Global()
@Module({
  providers,
  imports: [ConfigModule.forRoot()],
  exports: [...providers],
})
export class SharedModule {}
