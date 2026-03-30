'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { useTranslations } from 'next-intl';
import {
  Button,
  Input,
  Spinner,
  Chip,
  Card,
  CardBody,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
} from '@nextui-org/react';
import {
  CheckCircle,
  AlertCircle,
  Clock,
  XCircle,
  Plus,
  Building2,
} from 'lucide-react';
import toast from 'react-hot-toast';
import dayjs from 'dayjs';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuthContext } from '@lk68/ui';
import { createHttpClient, createWalletApi, createAuthApi } from '@lk68/api-client';
import type { User, UserBankAccount, WithdrawOrder } from '@lk68/types';
import { WithdrawOrderStatus } from '@lk68/types';

// ─── Status Badge ──────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: WithdrawOrderStatus }) {
  const map: Record<string, { color: 'warning' | 'success' | 'danger' | 'default' | 'primary'; icon: typeof Clock }> = {
    [WithdrawOrderStatus.PENDING]: { color: 'warning', icon: Clock },
    [WithdrawOrderStatus.PROCESSING]: { color: 'primary', icon: Clock },
    [WithdrawOrderStatus.SUBMITTED]: { color: 'primary', icon: Clock },
    [WithdrawOrderStatus.SUCCESS]: { color: 'success', icon: CheckCircle },
    [WithdrawOrderStatus.FAILED]: { color: 'danger', icon: AlertCircle },
    [WithdrawOrderStatus.CANCELED]: { color: 'default', icon: XCircle },
  };
  const cfg = map[status] ?? map[WithdrawOrderStatus.PENDING];
  const Icon = cfg.icon;
  return (
    <Chip size="sm" color={cfg.color} variant="flat" startContent={<Icon size={12} />}>
      {status}
    </Chip>
  );
}

// ─── Bank Account Form Schema ──────────────────────────────────────────────

const bankSchema = z.object({
  bank_name: z.string().min(1, 'Required'),
  account_name: z.string().min(1, 'Required'),
  account_number: z.string().min(1, 'Required'),
});

type BankFormData = z.infer<typeof bankSchema>;

// ─── Page ─────────────────────────────────────────────────────────────────

export default function WithdrawPage() {
  const t = useTranslations('withdraw');
  const { user: rawUser } = useAuthContext();
  const user = rawUser as User | null;

  const [bankAccounts, setBankAccounts] = useState<UserBankAccount[]>([]);
  const [selectedBank, setSelectedBank] = useState<UserBankAccount | null>(null);
  const [amount, setAmount] = useState('');
  const [otp, setOtp] = useState('');
  const [otpCountdown, setOtpCountdown] = useState(0);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [loadingBanks, setLoadingBanks] = useState(true);
  const [orders, setOrders] = useState<WithdrawOrder[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [savingBank, setSavingBank] = useState(false);
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const {
    register,
    handleSubmit: handleBankSubmit,
    formState: { errors: bankErrors },
    reset: resetBankForm,
  } = useForm<BankFormData>({
    resolver: zodResolver(bankSchema),
  });

  const fetchData = useCallback(async () => {
    try {
      const http = createHttpClient();
      const walletApi = createWalletApi(http);
      const [bankRes, ordRes] = await Promise.all([
        walletApi.getBankAccounts(),
        walletApi.getWithdrawOrders({ limit: 5 }),
      ]);
      const bankList = (Array.isArray(bankRes) ? bankRes : (bankRes as unknown as Record<string, unknown>)?.data ?? []) as UserBankAccount[];
      setBankAccounts(bankList);
      if (bankList.length > 0 && !selectedBank) {
        setSelectedBank(bankList.find((b) => b.is_default === 1) ?? bankList[0]);
      }
      const ordData = ordRes as unknown as { list?: WithdrawOrder[]; data?: { list?: WithdrawOrder[] } };
      setOrders(ordData?.list ?? ordData?.data?.list ?? []);
    } catch {
      // silent
    } finally {
      setLoadingBanks(false);
      setLoadingOrders(false);
    }
  }, [selectedBank]);

  useEffect(() => {
    fetchData();
    return () => {
      if (countdownRef.current) clearInterval(countdownRef.current);
    };
  }, [fetchData]);

  // ─── OTP ─────────────────────────────────────────────────────────────────

  const handleSendOtp = async () => {
    if (!user?.phone) {
      toast.error('Phone number not available');
      return;
    }
    setSendingOtp(true);
    try {
      const http = createHttpClient();
      const authApi = createAuthApi(http);
      await authApi.sendOtp({
        type: 'withdraw',
        phone: user.phone,
        country_code: user.country_code,
      });
      toast.success('OTP sent');
      setOtpCountdown(60);
      countdownRef.current = setInterval(() => {
        setOtpCountdown((prev) => {
          if (prev <= 1) {
            if (countdownRef.current) clearInterval(countdownRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Failed to send OTP');
    } finally {
      setSendingOtp(false);
    }
  };

  // ─── Add Bank Account ────────────────────────────────────────────────────

  const onSaveBank = async (data: BankFormData) => {
    setSavingBank(true);
    try {
      const http = createHttpClient();
      const walletApi = createWalletApi(http);
      await walletApi.saveBankAccount(data);
      toast.success('Bank account added');
      resetBankForm();
      onOpenChange();
      setLoadingBanks(true);
      await fetchData();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Failed');
    } finally {
      setSavingBank(false);
    }
  };

  // ─── Submit Withdrawal ───────────────────────────────────────────────────

  const handleWithdraw = async () => {
    if (!selectedBank) {
      toast.error(t('noBankAccount'));
      return;
    }
    const num = Number(amount);
    if (!num || num <= 0) {
      toast.error(t('amount'));
      return;
    }
    if (!otp) {
      toast.error(t('otp'));
      return;
    }

    setSubmitting(true);
    try {
      const http = createHttpClient();
      const walletApi = createWalletApi(http);
      await walletApi.createWithdrawOrder({
        amount: num,
        bank_account_id: selectedBank.id,
        otp,
      });
      toast.success(t('success'));
      setAmount('');
      setOtp('');
      setLoadingOrders(true);
      fetchData();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-lg p-4">
      <h1 className="mb-1 text-xl font-bold">{t('title')}</h1>

      {/* Bank Account Selection */}
      <p className="mb-3 text-sm text-gray-400">{t('selectBank')}</p>

      {loadingBanks ? (
        <div className="flex justify-center py-8"><Spinner size="lg" /></div>
      ) : (
        <>
          {bankAccounts.length === 0 ? (
            <Card className="mb-4 border border-dashed border-border bg-surface">
              <CardBody className="items-center gap-2 p-6">
                <Building2 size={32} className="text-gray-500" />
                <p className="text-sm text-gray-400">{t('noBankAccount')}</p>
                <Button size="sm" variant="bordered" className="border-gold text-gold" onPress={onOpen} startContent={<Plus size={14} />}>
                  {t('addBank')}
                </Button>
              </CardBody>
            </Card>
          ) : (
            <div className="mb-4 flex flex-col gap-2">
              {bankAccounts.map((ba) => (
                <Card
                  key={ba.id}
                  isPressable
                  onPress={() => setSelectedBank(ba)}
                  className={`border transition-colors ${
                    selectedBank?.id === ba.id ? 'border-gold bg-surface-light' : 'border-border bg-surface'
                  }`}
                >
                  <CardBody className="flex-row items-center justify-between p-3">
                    <div>
                      <p className="text-sm font-semibold">{ba.bank_name}</p>
                      <p className="text-xs text-gray-400">{ba.account_name} &middot; ****{ba.account_number.slice(-4)}</p>
                    </div>
                    {selectedBank?.id === ba.id && <CheckCircle size={20} className="text-gold" />}
                  </CardBody>
                </Card>
              ))}
              <Button size="sm" variant="light" className="self-start text-gold" onPress={onOpen} startContent={<Plus size={14} />}>
                {t('addBank')}
              </Button>
            </div>
          )}
        </>
      )}

      {/* Amount Input */}
      <div className="mb-4">
        <Input
          label={t('amount')}
          placeholder={t('amountPlaceholder')}
          type="number"
          variant="bordered"
          value={amount}
          onValueChange={setAmount}
          classNames={{
            inputWrapper: 'border-border bg-surface',
            label: 'text-gray-400',
          }}
        />
      </div>

      {/* OTP Section */}
      <div className="mb-4">
        <p className="mb-2 text-sm font-medium">{t('otp')}</p>
        <div className="flex gap-2">
          <Input
            placeholder="OTP"
            variant="bordered"
            value={otp}
            onValueChange={setOtp}
            classNames={{
              inputWrapper: 'border-border bg-surface',
            }}
          />
          <Button
            variant="bordered"
            className="min-w-[120px] border-gold text-gold"
            isLoading={sendingOtp}
            isDisabled={otpCountdown > 0}
            onPress={handleSendOtp}
          >
            {otpCountdown > 0 ? `${otpCountdown}s` : 'Send OTP'}
          </Button>
        </div>
        {user?.phone && (
          <p className="mt-1 text-xs text-gray-500">
            OTP will be sent to {user.country_code} {user.phone}
          </p>
        )}
      </div>

      {/* Submit */}
      <Button
        fullWidth
        isLoading={submitting}
        className="bg-btn-gradient mb-6 font-semibold text-white"
        onPress={handleWithdraw}
      >
        {t('submit')}
      </Button>

      {/* Recent Withdrawals */}
      <div className="mt-4">
        <h2 className="mb-3 text-base font-semibold">Recent Withdrawals</h2>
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
                    <p className="text-sm font-medium">{o.order_no}</p>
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

      {/* Add Bank Account Modal */}
      <Modal isOpen={isOpen} onOpenChange={onOpenChange} placement="center" classNames={{ base: 'bg-surface border border-border' }}>
        <ModalContent>
          {(onClose) => (
            <form onSubmit={handleBankSubmit(onSaveBank)}>
              <ModalHeader>{t('addBank')}</ModalHeader>
              <ModalBody className="flex flex-col gap-3">
                <Input
                  {...register('bank_name')}
                  label={t('bankName')}
                  variant="bordered"
                  isInvalid={!!bankErrors.bank_name}
                  errorMessage={bankErrors.bank_name?.message}
                  classNames={{ inputWrapper: 'border-border bg-surface-light', label: 'text-gray-400' }}
                />
                <Input
                  {...register('account_name')}
                  label={t('accountName')}
                  variant="bordered"
                  isInvalid={!!bankErrors.account_name}
                  errorMessage={bankErrors.account_name?.message}
                  classNames={{ inputWrapper: 'border-border bg-surface-light', label: 'text-gray-400' }}
                />
                <Input
                  {...register('account_number')}
                  label={t('accountNumber')}
                  variant="bordered"
                  isInvalid={!!bankErrors.account_number}
                  errorMessage={bankErrors.account_number?.message}
                  classNames={{ inputWrapper: 'border-border bg-surface-light', label: 'text-gray-400' }}
                />
              </ModalBody>
              <ModalFooter>
                <Button variant="light" onPress={onClose}>Cancel</Button>
                <Button type="submit" isLoading={savingBank} className="bg-btn-gradient text-white">
                  {t('submit')}
                </Button>
              </ModalFooter>
            </form>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}
