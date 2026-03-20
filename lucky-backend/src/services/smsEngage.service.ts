import { APIException } from 'src/exceptions';
import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class SmsEngageService {
  private readonly logger = new Logger(SmsEngageService.name);
  private readonly API_URL = 'https://otp.api.engagelab.cc/v1/custom-messages';
  private readonly API_KEY = 'd4o0734ao9habo8oj800';
  private readonly API_SECRET = 'i35ivmr2rhfkaubweaa7yhbp';
  private readonly TEMPLATE_ID = 'AVNT_VN_202501';

  constructor() {}

  /**
   * Send SMS via EngageLab API
   * @param to - Recipient phone number (e.g., +8618701235678)
   * @param otp - OTP code
   * @returns Promise<void>
   */
  async sendOTP(to: string, otp: string): Promise<void> {
    try {
      const authString = Buffer.from(`${this.API_KEY}:${this.API_SECRET}`).toString('base64');

      const payload = {
        to,
        template: {
          id: this.TEMPLATE_ID,
          params: {
            code: otp,
          },
        },
      };

      this.logger.log(`[SMS] Sending SMS to: ${to}`);

      const response = await axios.post(this.API_URL, payload, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Basic ${authString}`,
        },
        validateStatus: () => true, // Accept all HTTP status codes
      });

      this.logger.log(`[SMS] Status: ${response.status}`);
      this.logger.log(`[SMS] Response: ${JSON.stringify(response.data)}`);

      // Check if the API returned success with message_id
      if (response.data && response.data.message_id) {
        return;
      }

      // Handle error response
      throw new Error(`SMS API error: ${response.data.message || JSON.stringify(response.data)}`);

    } catch (error) {
      this.logger.error(`SMS send failed: ${error.message}`, error.stack);
      throw new APIException(error);
    }
  }
}
