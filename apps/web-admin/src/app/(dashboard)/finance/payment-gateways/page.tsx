'use client';

import { CreditCard } from 'lucide-react';
import { PageHeader } from '@/components/ui';

export default function PaymentGatewaysPage() {
  return (
    <div className="p-6 space-y-4">
      <PageHeader
        title="Payment Gateways"
        description="Configure payment gateway integrations"
      />

      <div className="bg-card rounded-lg border border-border p-12 flex flex-col items-center justify-center text-center">
        <CreditCard className="w-12 h-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">Managed via System Configuration</h3>
        <p className="text-sm text-muted-foreground max-w-md">
          Payment gateways are managed via system configuration. Please contact a system
          administrator to add, update, or remove payment gateway integrations.
        </p>
      </div>
    </div>
  );
}
