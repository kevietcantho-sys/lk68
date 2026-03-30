import { Global, Module } from '@nestjs/common';
import { PubSubService } from './pubsub.service';

@Global()
@Module({
  imports: [],
  providers: [PubSubService],
  exports: [PubSubService],
})
export class PubSubModule {}
