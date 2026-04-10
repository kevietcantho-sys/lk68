import { Injectable, Logger } from "@nestjs/common";
import axios from "axios";
import { createCipheriv, createDecipheriv, createHash } from "crypto";

interface RubikpayPaymentParams {
  apiHost: string;
  merchantCode: string;
  apiKey: string;
  secretKey: string;
  transactionCode: string;
  transactionAmount: number;
  paymentCode: string;
  userId: string;
  currencyCode: string;
  returnUrl: string;
  callbackUrl: string;
  bankCode?: string;
}

interface RubikpayPayoutParams {
  apiHost: string;
  merchantCode: string;
  apiKey: string;
  secretKey: string;
  transactionCode: string;
  transactionAmount: number;
  payoutCode: string;
  userId: string;
  currencyCode: string;
  bankAccountNumber: string;
  bankCode: string;
  bankName: string;
  accountName: string;
  ifscCode?: string;
  callbackUrl?: string;
}

interface RubikpayStatusParams {
  apiHost: string;
  merchantCode: string;
  apiKey: string;
  secretKey: string;
  transactionCode: string;
}

interface RubikpayTransactionStatus {
  transaction_no: string;
  transaction_code: string;
  amount: string;
  transaction_fee: string;
  transaction_ref: string | null;
  transaction_ref2: string | null;
  status: string | number; // Can be "pending"/"completed"/"failed" or 1/2/3/4/7
  type: string; // deposit, payout
  note: string | null;
  method_name: string;
  currency_name: string;
  currency_code: string;
  datetime: string;
}

interface RubikpayCallbackData {
  transaction_code: string;
  transaction_status: number; // Integer: 1=Pending, 2=Completed, 3=Failed, 4=Manual process, 7=Refund
  transaction_amount: number;
  transaction_fee: number;
  currency_code: string;
  transaction_no: string;
  transaction_actual_amount?: number;
  transaction_ref?: string;
}

export { RubikpayCallbackData };

@Injectable()
export class RubikpayService {
  private readonly logger = new Logger(RubikpayService.name);

  /**
   * Encrypt/Decrypt function for Rubikpay
   * Uses AES-256-CBC encryption
   */
  private encryptDecrypt(action: 'encrypt' | 'decrypt', data: string, apiKey: string, secretKey: string): string {
    const encryptMethod = 'aes-256-cbc';

    // Generate key and IV
    const key = createHash('sha256').update(apiKey, 'utf8').digest().subarray(0, 32);
    const iv = createHash('sha256').update(secretKey, 'utf8').digest().toString('hex').slice(0, 16);

    if (action === 'encrypt') {
      const cipher = createCipheriv(
        encryptMethod,
        key as unknown as Uint8Array,
        Buffer.from(iv, 'utf8') as unknown as Uint8Array,
      );
      let encrypted = cipher.update(data, 'utf8', 'base64');
      encrypted += cipher.final('base64');
      return encodeURIComponent(encrypted);
    } else {
      const decipher = createDecipheriv(
        encryptMethod,
        key as unknown as Uint8Array,
        Buffer.from(iv, 'utf8') as unknown as Uint8Array,
      );
      const decodedData = decodeURIComponent(data);
      let decrypted = decipher.update(decodedData, 'base64', 'utf8');
      decrypted += decipher.final('utf8');
      return decrypted;
    }
  }

  /**
   * Create Rubikpay payment (deposit) URL
   */
  async createDepositOrder(params: RubikpayPaymentParams): Promise<string> {
    try {
      const timestamp = Math.floor(Date.now() / 1000);

      // Build parameter string
      const paramParts = [
        `merchant_code=${params.merchantCode}`,
        `merchant_api_key=${params.apiKey}`,
        `transaction_code=${params.transactionCode}`,
        `transaction_timestamp=${timestamp}`,
        `transaction_amount=${params.transactionAmount}`,
        `payment_code=${params.paymentCode}`,
        `user_id=${params.userId}`,
        `currency_code=${params.currencyCode}`,
        `callback_url=${params.callbackUrl}`,
        `return_url=${params.returnUrl}`,
      ];

      if (params.bankCode) {
        paramParts.push(`bank_code=${params.bankCode}`);
      }

      const paramString = paramParts.join('&');

      // Encrypt parameters
      const encryptedKey = this.encryptDecrypt('encrypt', paramString, params.apiKey, params.secretKey);

      // Build payment URL
      const paymentUrl = `${params.apiHost}/${params.merchantCode}/v2/dopayment?key=${encryptedKey}`;

      this.logger.log(`[Rubikpay Deposit] URL: ${paymentUrl}`);
      this.logger.log(`[Rubikpay Deposit] Params: ${paramString}`);

      return paymentUrl;
    } catch (error) {
      this.logger.error(`Rubikpay deposit order creation failed: ${error.message}`, error.stack);
      throw error;
    }
  }

  /**
   * Query Rubikpay transaction status
   */
  async queryOrder(params: RubikpayStatusParams): Promise<RubikpayTransactionStatus | null> {
    try {
      // Build parameter string
      const paramString = `merchant_api_key=${params.apiKey}&transaction_code=${params.transactionCode}`;

      // Encrypt parameters
      const encryptedKey = this.encryptDecrypt('encrypt', paramString, params.apiKey, params.secretKey);

      const url = `${params.apiHost}/api/v1/${params.merchantCode}/transactions/status`;
      const requestData = JSON.stringify({ key: encryptedKey });

      this.logger.log(`[Rubikpay Query] URL: ${url}`);
      this.logger.log(`[Rubikpay Query] Transaction: ${params.transactionCode}`);
      this.logger.log(`[Rubikpay Query] Data: ${requestData}`);

      // Send request
      const response = await axios.post(
        url,
        requestData,
        {
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          validateStatus: () => true, // Accept all HTTP status codes
        }
      );

      this.logger.log(`[Rubikpay Query] Status: ${response.status}`);
      this.logger.log(`[Rubikpay Query] Response: ${JSON.stringify(response.data)}`);

      if (response.status !== 200) {
        this.logger.error(`[Rubikpay Query] HTTP Error ${response.status}: ${JSON.stringify(response.data)}`);
        return null;
      }

      if (response.data.success && response.data.data && response.data.data.length > 0) {
        return response.data.data[0];
      } else {
        this.logger.log(`Rubikpay query failed: ${params.transactionCode} ${response.data.message}`);
        return null;
      }
    } catch (error) {
      this.logger.error(`Rubikpay order query failed: ${params.transactionCode} ${error.message}`, error.stack);
      return null;
    }
  }

  /**
   * Create Rubikpay payout (withdraw) order
   */
  async createWithdrawOrder(params: RubikpayPayoutParams): Promise<void> {
    try {
      const timestamp = Math.floor(Date.now() / 1000);

      // Build parameter object
      const paramObj: any = {
        merchant_code: params.merchantCode,
        transaction_code: params.transactionCode,
        transaction_timestamp: timestamp,
        payout_code: params.payoutCode,
        transaction_amount: params.transactionAmount,
        user_id: params.userId,
        currency_code: params.currencyCode,
        bank_account_number: params.bankAccountNumber,
        bank_code: params.bankCode,
        bank_name: params.bankName,
        account_name: params.accountName,
      };

      if (params.ifscCode) {
        paramObj.ifsc_code = params.ifscCode;
      }

      if (params.callbackUrl) {
        paramObj.callback_url = params.callbackUrl;
      }

      // Convert to string for encryption
      const paramString = JSON.stringify(paramObj);

      // Encrypt parameters
      const encryptedKey = this.encryptDecrypt('encrypt', paramString, params.apiKey, params.secretKey);

      const url = `${params.apiHost}/api/v1/payout/${params.merchantCode}`;
      const requestData = JSON.stringify({ key: encryptedKey });

      this.logger.log(`[Rubikpay Payout] URL: ${url}`);
      this.logger.log(`[Rubikpay Payout] Transaction: ${params.transactionCode}`);
      this.logger.log(`[Rubikpay Payout] Params: ${paramString}`);
      this.logger.log(`[Rubikpay Payout] Data: ${requestData}`);

      // Send request
      const response = await axios.post(
        url,
        requestData,
        {
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          validateStatus: () => true, // Accept all HTTP status codes
        }
      );

      this.logger.log(`[Rubikpay Payout] Status: ${response.status}`);
      this.logger.log(`[Rubikpay Payout] Response: ${JSON.stringify(response.data)}`);

      if (response.status !== 200) {
        throw new Error(`Rubikpay payout HTTP error ${response.status}: ${JSON.stringify(response.data)}`);
      }

      if (!response.data.success) {
        throw new Error(`Rubikpay payout API error: ${response.data.message}`);
      }
    } catch (error) {
      this.logger.error(`Rubikpay payout order creation failed: ${error.message}`, error.stack);
      throw error;
    }
  }

  /**
   * Query Rubikpay withdraw order status (uses same API as deposit)
   */
  async queryWithdrawOrder(params: RubikpayStatusParams): Promise<RubikpayTransactionStatus | null> {
    return this.queryOrder(params);
  }

  /**
   * Check if transaction is successful
   * Status can be: string ("completed", "success") or number (2)
   */
  isTransactionSuccess(status: string | number): boolean {
    if (typeof status === 'number') {
      return status === 2; // Completed
    }
    return status === 'completed' || status === 'success';
  }

  /**
   * Check if transaction is failed
   * Status can be: string ("failed") or number (3)
   */
  isTransactionFailed(status: string | number): boolean {
    if (typeof status === 'number') {
      return status === 3; // Failed
    }
    return status === 'failed';
  }

  /**
   * Check if transaction is pending
   * Status can be: string ("pending") or number (1)
   */
  isTransactionPending(status: string | number): boolean {
    if (typeof status === 'number') {
      return status === 1; // Pending
    }
    return status === 'pending';
  }
}
