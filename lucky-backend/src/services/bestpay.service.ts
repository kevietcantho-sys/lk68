import { Injectable, Logger } from "@nestjs/common";
import axios from "axios";
import { createHash } from "crypto";

interface Bestpay88OrderParams {
  apiHost: string;
  orderNo: string;
  productId: string;
  productName: string;
  currency: string;
  oriPrice: number;
  channelCode: string;
  returnUrl: string;
  notifyUrl: string;
  mchId: string;
  apiKey: string;
}

interface Bestpay88QueryParams {
  apiHost: string;
  orderNo: string;
  mchId: string;
  apiKey: string;
}

interface Bestpay88OrderQueryResult {
  oriPrice: number;
  payPrice: number;
  mchId: string;
  orderNo: string;
  productId: string;
  productName: string;
  status: number; // 1: 支付成功, -1: 下单中, 0: 等待支付, 2: 支付超时
  payDateTime?: number;
}

interface Bestpay88WithdrawParams {
  apiHost: string;
  orderNo: string;
  withdrawType: string;
  amount: number;
  currency: string;
  realName: string;
  notifyUrl: string;
  bankNo: string;
  ifsc: string;
  mchId: string;
  apiKey: string;
}

interface Bestpay88WithdrawQueryParams {
  apiHost: string;
  orderNo: string;
  mchId: string;
  apiKey: string;
}

interface Bestpay88WithdrawQueryResult {
  mchId: string;
  amount: number;
  orderNo: string;
  orderId: string;
  realName: string;
  phone?: string;
  status: number; // 0: 未支付, 1: 成功, 2: 失败
  createTime: number;
  finishTime?: number;
  msg: string;
}

@Injectable()
export class BestpayService {
  private readonly logger = new Logger(BestpayService.name);

  /**
   * Create MD5 signature for bestpay88
   * Format: mchId + t + appKey + sorted_params (excluding t)
   */
  private createSign(params: Record<string, any>, mchId: string, t: string, apiKey: string): string {
    // Sort parameters by key (excluding t)
    const sortedKeys = Object.keys(params).sort();

    // Build sorted params string: key1=value1&key2=value2&...
    const sortedParamsStr = sortedKeys
      .map(key => `${key}=${params[key]}`)
      .join('&');

    // Build sign string: mchId + t + apiKey + sortedParams
    const signStr = mchId + t + apiKey + sortedParamsStr;

    // Generate MD5 hash (uppercase)
    return createHash('md5').update(signStr).digest('hex').toUpperCase();
  }

  /**
   * Create bestpay88 deposit order
   */
  async createDepositOrder(params: Bestpay88OrderParams): Promise<string> {
    try {
      const timestamp = Date.now().toString();

      // Request params (excluding t)
      const requestParams = {
        orderNo: params.orderNo,
        productId: params.productId,
        productName: params.productName,
        currency: params.currency,
        oriPrice: params.oriPrice.toString(),
        channelCode: params.channelCode,
        returnUrl: params.returnUrl,
        notifyUrl: params.notifyUrl,
        mchId: params.mchId,
      };

      // Generate signature (mchId + t + apiKey + sorted params)
      const sign = this.createSign(requestParams, params.mchId, timestamp, params.apiKey);

      // Build form data (include t and sign)
      const formData = new URLSearchParams({
        ...requestParams,
        t: timestamp,
        sign,
      });

      const url = `${params.apiHost}/api/order/newAdd`;

      this.logger.log(`[Bestpay88 Deposit] URL: ${url}`);
      this.logger.log(`[Bestpay88 Deposit] Order: ${params.orderNo}`);
      this.logger.log(`[Bestpay88 Deposit] Data: ${formData.toString()}`);

      // Send request
      const response = await axios.post(
        url,
        formData.toString(),
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Accept': 'application/json',
          },
          validateStatus: () => true, // Accept all HTTP status codes
        }
      );

      this.logger.log(`[Bestpay88 Deposit] Status: ${response.status}`);
      this.logger.log(`[Bestpay88 Deposit] Response: ${JSON.stringify(response.data)}`);

      if (response.status !== 200) {
        throw new Error(`Bestpay88 deposit HTTP error ${response.status}: ${JSON.stringify(response.data)}`);
      }

      if (response.data.code === 0) {
        return response.data.data;
      } else {
        throw new Error(`Bestpay88 API error: ${response.data.message}`);
      }
    } catch (error) {
      this.logger.error(`Bestpay88 order creation failed: ${error.message}`, error.stack);
      throw error;
    }
  }

  /**
   * Query bestpay88 order status
   */
  async queryOrder(params: Bestpay88QueryParams): Promise<Bestpay88OrderQueryResult | null> {
    try {
      const timestamp = Date.now().toString();

      // Request params (excluding t)
      const requestParams = {
        orderNo: params.orderNo,
        mchId: params.mchId,
      };

      // Generate signature
      const sign = this.createSign(requestParams, params.mchId, timestamp, params.apiKey);

      // Build query params
      const queryParams = new URLSearchParams({
        ...requestParams,
        t: timestamp,
        sign,
      });

      const url = `${params.apiHost}/api/order/get?${queryParams.toString()}`;

      this.logger.log(`[Bestpay88 Query] URL: ${url}`);
      this.logger.log(`[Bestpay88 Query] Order: ${params.orderNo}`);
      this.logger.log(`[Bestpay88 Query] Params: ${queryParams.toString()}`);

      // Send request
      const response = await axios.get(
        url,
        {
          headers: {
            'Accept': 'application/json',
          },
          validateStatus: () => true, // Accept all HTTP status codes
        }
      );

      this.logger.log(`[Bestpay88 Query] Status: ${response.status}`);
      this.logger.log(`[Bestpay88 Query] Response: ${JSON.stringify(response.data)}`);

      if (response.status !== 200) {
        this.logger.error(`[Bestpay88 Query] HTTP Error ${response.status}: ${JSON.stringify(response.data)}`);
        return null;
      }

      if (response.data.code === 0) {
        return response.data.data;
      } else {
        this.logger.warn(`Bestpay88 query failed: ${response.data.message}`);
        return null;
      }
    } catch (error) {
      this.logger.error(`Bestpay88 order query failed: ${error.message}`, error.stack);
      return null;
    }
  }

  /**
   * Create bestpay88 withdraw order
   */
  async createWithdrawOrder(params: Bestpay88WithdrawParams): Promise<void> {
    try {
      const timestamp = Date.now().toString();

      // Request params (excluding t)
      const requestParams = {
        mchId: params.mchId,
        orderNo: params.orderNo,
        withdrawType: params.withdrawType,
        amount: params.amount.toString(),
        currency: params.currency,
        realName: params.realName,
        notifyUrl: params.notifyUrl,
        bankNo: params.bankNo,
        ifsc: params.ifsc,
      };

      // Generate signature
      const sign = this.createSign(requestParams, params.mchId, timestamp, params.apiKey);

      // Build form data
      const formData = new URLSearchParams({
        ...requestParams,
        t: timestamp,
        sign,
      });

      const url = `${params.apiHost}/api/withdraw/newAdd`;

      this.logger.log(`[Bestpay88 Withdraw] URL: ${url}`);
      this.logger.log(`[Bestpay88 Withdraw] Order: ${params.orderNo}`);
      this.logger.log(`[Bestpay88 Withdraw] Data: ${formData.toString()}`);

      // Send request
      const response = await axios.post(
        url,
        formData.toString(),
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Accept': 'application/json',
          },
          validateStatus: () => true, // Accept all HTTP status codes
        }
      );

      this.logger.log(`[Bestpay88 Withdraw] Status: ${response.status}`);
      this.logger.log(`[Bestpay88 Withdraw] Response: ${JSON.stringify(response.data)}`);

      if (response.status !== 200) {
        throw new Error(`Bestpay88 withdraw HTTP error ${response.status}: ${JSON.stringify(response.data)}`);
      }

      if (response.data.code !== 0) {
        throw new Error(`Bestpay88 withdraw API error: ${response.data.message}`);
      }
    } catch (error) {
      this.logger.error(`Bestpay88 withdraw order creation failed: ${error.message}`, error.stack);
      throw error;
    }
  }

  /**
   * Query bestpay88 withdraw order status
   */
  async queryWithdrawOrder(params: Bestpay88WithdrawQueryParams): Promise<Bestpay88WithdrawQueryResult | null> {
    try {
      const timestamp = Date.now().toString();

      // Request params (excluding t)
      const requestParams = {
        orderNo: params.orderNo,
        mchId: params.mchId,
      };

      // Generate signature
      const sign = this.createSign(requestParams, params.mchId, timestamp, params.apiKey);

      // Build query params
      const queryParams = new URLSearchParams({
        ...requestParams,
        t: timestamp,
        sign,
      });

      const url = `${params.apiHost}/api/withdraw/queryOrder?${queryParams.toString()}`;

      this.logger.log(`[Bestpay88 Withdraw Query] URL: ${url}`);
      this.logger.log(`[Bestpay88 Withdraw Query] Order: ${params.orderNo}`);
      this.logger.log(`[Bestpay88 Withdraw Query] Params: ${queryParams.toString()}`);

      // Send request
      const response = await axios.get(
        url,
        {
          headers: {
            'Accept': 'application/json',
          },
          validateStatus: () => true, // Accept all HTTP status codes
        }
      );

      this.logger.log(`[Bestpay88 Withdraw Query] Status: ${response.status}`);
      this.logger.log(`[Bestpay88 Withdraw Query] Response: ${JSON.stringify(response.data)}`);

      if (response.status !== 200) {
        this.logger.error(`[Bestpay88 Withdraw Query] HTTP Error ${response.status}: ${JSON.stringify(response.data)}`);
        return null;
      }

      if (response.data.code === 0) {
        return response.data.data;
      } else {
        this.logger.warn(`Bestpay88 withdraw query failed: ${response.data.message}`);
        return null;
      }
    } catch (error) {
      this.logger.error(`Bestpay88 withdraw order query failed: ${error.message}`, error.stack);
      return null;
    }
  }
}
