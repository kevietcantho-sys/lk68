import { Injectable } from '@nestjs/common';
import { ApiConfigService } from 'src/shared/api-config.service';
import * as crypto from 'crypto';

export interface LiveStreamUrls {
  pushUrl: string;
  pullUrl: string;
  streamName: string;
}

@Injectable()
export class LiveService {
  constructor(private readonly configService: ApiConfigService) {}

  /**
   * 创建直播流
   */
  async createLive(stream: string): Promise<LiveStreamUrls> {
    const liveConfig = this.configService.tcliveConfig;
    const streamName = stream;

    // 计算过期时间（当前时间 + 指定小时数）
    const pushExpireTime = Math.floor(Date.now() / 1000) + (liveConfig.pushExpireHours * 3600);
    const pullExpireTime = Math.floor(Date.now() / 1000) + (liveConfig.pullExpireHours * 3600);

    // 生成推流和拉流URL
    const pushUrl = this.generateStreamUrl(
      liveConfig.pushDomain,
      liveConfig.appName,
      streamName,
      liveConfig.pushKey,
      pushExpireTime
    );
    const pullUrl = this.generateStreamUrl(
      liveConfig.pullDomain,
      liveConfig.appName,
      streamName,
      liveConfig.pullKey,
      pullExpireTime
    );

    return {
      pushUrl,
      pullUrl,
      streamName,
    };
  }

  /**
   * 生成流媒体URL
   * 格式: webrtc://domain/AppName/StreamName?txSecret=Md5(key+StreamName+hex(time))&txTime=hex(time)
   */
  private generateStreamUrl(domain: string, appName: string, streamName: string, key: string, expireTime: number): string {
    // 转换时间为十六进制
    const hexTime = expireTime.toString(16);

    // 生成MD5签名：Md5(key+StreamName+hex(time))
    const signString = key + streamName + hexTime;
    const txSecret = crypto.createHash('md5').update(signString).digest('hex');

    // 构建URL
    const baseUrl = `webrtc://${domain}/${appName}/${streamName}`;
    if (!key) {
      return baseUrl;
    }

    const params = new URLSearchParams({
      txSecret,
      txTime: hexTime
    });

    return `${baseUrl}?${params.toString()}`;
  }

  /**
   * 验证流URL是否有效
   */
  validateStreamUrl(url: string, key: string): boolean {
    try {
      const urlObj = new URL(url);
      const txSecret = urlObj.searchParams.get('txSecret');
      const txTime = urlObj.searchParams.get('txTime');

      if (!txSecret || !txTime) {
        return false;
      }

      // 检查是否过期
      const expireTime = parseInt(txTime, 16);
      const currentTime = Math.floor(Date.now() / 1000);
      if (currentTime > expireTime) {
        return false;
      }

      // 验证签名
      const pathParts = urlObj.pathname.split('/');
      const streamName = pathParts[pathParts.length - 1];
      const expectedSecret = crypto.createHash('md5')
        .update(key + streamName + txTime)
        .digest('hex');

      return txSecret === expectedSecret;
    } catch (error) {
      return false;
    }
  }

  /**
   * 获取流URL信息
   */
  getStreamInfo(url: string): { streamName: string; expireTime: number; domain: string; appName: string } | null {
    try {
      const urlObj = new URL(url);
      const txTime = urlObj.searchParams.get('txTime');

      if (!txTime) {
        return null;
      }

      const pathParts = urlObj.pathname.split('/').filter(part => part);
      const appName = pathParts[0];
      const streamName = pathParts[1];
      const expireTime = parseInt(txTime, 16);

      return {
        streamName,
        expireTime,
        domain: urlObj.hostname,
        appName
      };
    } catch (error) {
      return null;
    }
  }
}
