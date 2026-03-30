'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Button } from '@nextui-org/react';
import { CheckCircle2 } from 'lucide-react';

function DepositSuccessContent() {
  const t = useTranslations('deposit');
  const searchParams = useSearchParams();
  const orderNo = searchParams?.get('order_no');

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6">
      <div className="flex flex-col items-center gap-4 text-center">
        <CheckCircle2 size={64} className="text-green-500" />
        <h1 className="text-2xl font-bold">{t('successTitle')}</h1>
        <p className="text-sm text-gray-400">{t('successMessage')}</p>

        {orderNo && (
          <p className="text-xs text-gray-500">
            {t('orderNo')}: {orderNo}
          </p>
        )}

        <Button
          as={Link}
          href="/"
          className="bg-btn-gradient mt-4 font-semibold text-white"
          fullWidth
          style={{ maxWidth: '20rem' }}
        >
          {t('backToHome')}
        </Button>
      </div>
    </div>
  );
}

export default function DepositSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
        </div>
      }
    >
      <DepositSuccessContent />
    </Suspense>
  );
}
