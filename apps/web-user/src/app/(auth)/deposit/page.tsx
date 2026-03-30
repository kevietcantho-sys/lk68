'use client';

import { useEffect, useState, useCallback } from 'react';
import { useTranslations } from 'next-intl';
import { Button, Input, Spinner, Chip, Card, CardBody } from '@nextui-org/react';
import { CheckCircle, AlertCircle, Clock, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import dayjs from 'dayjs';
import { createHttpClient, createWalletApi } from '@lk68/api-client';
import type { PaymentGateway, DepositOrder } from '@lk68/types';
import { DepositOrderStatus } from '@lk68/types';

const QUICK_AMOUNTS = [100, 500, 1000, 5000];

interface DepositBank {
  code: string;
  name: string;
}

function parseDepositBanks(raw: unknown): DepositBank[] {
  if (!raw) return [];
  try {
    const arr = typeof raw === 'string' ? JSON.parse(raw) : raw;
    if (Array.isArray(arr)) return arr as DepositBank[];
  } catch {}
  return [];
}

function StatusBadge({ status }: { status: DepositOrderStatus }) {
  const map: Record<DepositOrderStatus, { color: 'warning' | 'success' | 'danger' | 'default'; icon: typeof Clock }> = {
    [DepositOrderStatus.PENDING]: { color: 'warning', icon: Clock },
    [DepositOrderStatus.SUCCESS]: { color: 'success', icon: CheckCircle },
    [DepositOrderStatus.FAILED]: { color: 'danger', icon: AlertCircle },
    [DepositOrderStatus.EXPIRED]: { color: 'default', icon: XCircle },
  };
  const cfg = map[status] ?? map[DepositOrderStatus.PENDING];
  const Icon = cfg.icon;
  return (
    <Chip size="sm" color={cfg.color} variant="flat" startContent={<Icon size={12} />}>
      {status}
    </Chip>
  );
}

export default function DepositPage() {
  const t = useTranslations('deposit');

  const [gateways, setGateways] = useState<PaymentGateway[]>([]);
  const [selectedGateway, setSelectedGateway] = useState<PaymentGateway | null>(null);
  const [amount, setAmount] = useState('');
  const [bankCode, setBankCode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [loadingGateways, setLoadingGateways] = useState(true);
  const [orders, setOrders] = useState<DepositOrder[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const http = createHttpClient();
      const walletApi = createWalletApi(http);
      const [gwRes, ordRes] = await Promise.all([
        walletApi.getPaymentGateways(),
        walletApi.getDepositOrders({ limit: 5 }),
      ]);
      const gwList = (Array.isArray(gwRes) ? gwRes : (gwRes as unknown as Record<string, unknown>)?.data ?? []) as PaymentGateway[];
      setGateways(gwList);
      const ordData = ordRes as unknown as { list?: DepositOrder[]; data?: { list?: DepositOrder[] } };
      setOrders(ordData?.list ?? ordData?.data?.list ?? []);
    } catch {
      // silent
    } finally {
      setLoadingGateways(false);
      setLoadingOrders(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const banks = selectedGateway ? parseDepositBanks(selectedGateway.deposit_banks) : [];

  const handleSelectGateway = (gw: PaymentGateway) => {
    setSelectedGateway(gw);
    setAmount('');
    setBankCode('');
  };

  const handleSubmit = async () => {
    if (!selectedGateway) return;
    const num = Number(amount);
    if (!num || num < selectedGateway.min_deposit || num > selectedGateway.max_deposit) {
      toast.error(`${t('minAmount', { min: selectedGateway.min_deposit })} / ${t('maxAmount', { max: selectedGateway.max_deposit })}`);
      return;
    }
    if (banks.length > 0 && !bankCode) {
      toast.error(t('bankCode'));
      return;
    }

    setSubmitting(true);
    try {
      const http = createHttpClient();
      const walletApi = createWalletApi(http);
      const res = await walletApi.createDepositOrder({
        payment_gateway_id: selectedGateway.id,
        bank_code: bankCode || undefined,
        amount: num,
        return_url: window.location.origin + '/deposit-success',
      });
      const data = res as unknown as { pay_url?: string; order_no?: string };
      toast.success(t('success'));
      if (data.pay_url) {
        window.location.href = data.pay_url;
      } else {
        setAmount('');
        setBankCode('');
        fetchData();
      }
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-lg p-4">
      <h1 className="mb-1 text-xl font-bold">{t('title')}</h1>

      {/* Gateway Selection */}
      <p className="mb-3 text-sm text-gray-400">{t('selectMethod')}</p>
      {loadingGateways ? (
        <div className="flex justify-center py-8"><Spinner size="lg" /></div>
      ) : gateways.length === 0 ? (
        <p className="py-4 text-center text-sm text-gray-500">No payment methods available</p>
      ) : (
        <div className="mb-4 flex flex-col gap-2">
          {gateways.map((gw) => (
            <Card
              key={gw.id}
              isPressable
              onPress={() => handleSelectGateway(gw)}
              className={`border transition-colors ${
                selectedGateway?.id === gw.id
                  ? 'border-gold bg-surface-light'
                  : 'border-border bg-surface'
              }`}
            >
              <CardBody className="flex-row items-center justify-between gap-3 p-3">
                <div>
                  <p className="font-semibold">{gw.name}</p>
                  <p className="text-xs text-gray-400">
                    {t('minAmount', { min: gw.min_deposit })} &middot;{' '}
                    {t('maxAmount', { max: gw.max_deposit })}
                    {gw.transaction_fee > 0 && ` · Fee: ${gw.transaction_fee}%`}
                  </p>
                </div>
                {selectedGateway?.id === gw.id && (
                  <CheckCircle size={20} className="text-gold" />
                )}
              </CardBody>
            </Card>
          ))}
        </div>
      )}

      {/* Bank Code Selector */}
      {selectedGateway && banks.length > 0 && (
        <div className="mb-4">
          <p className="mb-2 text-sm font-medium">{t('bankCode')}</p>
          <div className="flex flex-wrap gap-2">
            {banks.map((b) => (
              <Button
                key={b.code}
                size="sm"
                variant={bankCode === b.code ? 'solid' : 'bordered'}
                className={bankCode === b.code ? 'bg-btn-gradient text-white' : 'border-border'}
                onPress={() => setBankCode(b.code)}
              >
                {b.name}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Amount Input */}
      {selectedGateway && (
        <div className="mb-4">
          <Input
            label={t('amount')}
            placeholder={t('amountPlaceholder')}
            type="number"
            variant="bordered"
            value={amount}
            onValueChange={setAmount}
            description={`${t('minAmount', { min: selectedGateway.min_deposit })} · ${t('maxAmount', { max: selectedGateway.max_deposit })}`}
            classNames={{
              inputWrapper: 'border-border bg-surface',
              label: 'text-gray-400',
            }}
          />
          <div className="mt-2 flex flex-wrap gap-2">
            {QUICK_AMOUNTS.map((qa) => (
              <Button
                key={qa}
                size="sm"
                variant={amount === String(qa) ? 'solid' : 'bordered'}
                className={amount === String(qa) ? 'bg-btn-gradient text-white' : 'border-border'}
                onPress={() => setAmount(String(qa))}
              >
                {qa}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Submit */}
      {selectedGateway && (
        <Button
          fullWidth
          isLoading={submitting}
          className="bg-btn-gradient mb-6 font-semibold text-white"
          onPress={handleSubmit}
        >
          {t('submit')}
        </Button>
      )}

      {/* Recent Orders */}
      <div className="mt-4">
        <h2 className="mb-3 text-base font-semibold">{t('orderHistory')}</h2>
        {loadingOrders ? (
          <div className="flex justify-center py-4"><Spinner size="sm" /></div>
        ) : orders.length === 0 ? (
          <p className="text-center text-sm text-gray-500">No orders yet</p>
        ) : (
          <div className="flex flex-col gap-2">
            {orders.map((o) => (
              <Card key={o.id} className="border border-border bg-surface">
                <CardBody className="flex-row items-center justify-between p-3">
                  <div>
                    <p className="text-sm font-medium">{t('orderNo')}: {o.order_no}</p>
                    <p className="text-xs text-gray-400">{dayjs(o.created_at).format('YYYY-MM-DD HH:mm')}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-sm font-semibold">{o.amount}</span>
                    <StatusBadge status={o.status} />
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
