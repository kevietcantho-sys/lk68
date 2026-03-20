import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class SmsAnchorService {
  private readonly logger = new Logger(SmsAnchorService.name);
  private readonly API_URL = 'https://api.anchor-sms.com:8443/mt/sendMtSmsNoToken';
  private readonly API_USER = 'ACS_2025_VN';
  private readonly API_PASS = 'User12345!';
  private readonly API_FROM = '66886';

  constructor() {}

  /**
   * Send SMS via Anchor SMS API
   * @param to - Recipient phone number (e.g., +60149397589)
   * @param otp - OTP
   * @returns Promise<void>
   */
  async sendOTP(to: string, otp: string): Promise<void> {
    try {
      const message = `Ma OTP ${otp}. Quy Khach vui long bao mat va khong chia se OTP cho bat cu ai.`;
      const queryParams = new URLSearchParams({
        to,
        message,
        user: this.API_USER,
        pass: this.API_PASS,
        from: this.API_FROM,
        dataCoding: '0',
      });

      const url = `${this.API_URL}?${queryParams.toString()}`;

      this.logger.log(`[SMS] Sending SMS to: ${to}`);
      this.logger.log(`[SMS] URL: ${url}`);

      const response = await axios.get(url, {
        headers: {
          'Accept': 'application/json',
        },
        validateStatus: () => true, // Accept all HTTP status codes
      });

      this.logger.log(`[SMS] Status: ${response.status}`);
      this.logger.log(`[SMS] Response: ${JSON.stringify(response.data)}`);

      // Check if the API returned an error in the response body
      if (response.data && response.data.data && response.data.data.statusCode == '001') {
        return;
      }

      throw new Error(`SMS API error: ${response.data.error}`);

    } catch (error) {
      this.logger.error(`SMS send failed: ${error.message}`, error.stack);
      throw error;
    }
  }
}

