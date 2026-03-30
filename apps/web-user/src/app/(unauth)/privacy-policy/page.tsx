'use client';

import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPolicyPage() {
  const tPolicy = useTranslations('policy');
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background p-4">
      <button onClick={() => router.back()} className="mb-4 flex items-center gap-1 text-sm text-gray-400">
        <ArrowLeft size={18} /> {tPolicy('privacyPolicy')}
      </button>

      <h1 className="mb-6 text-xl font-bold">{tPolicy('privacyPolicy')}</h1>

      <div className="space-y-4 text-sm text-gray-300 leading-relaxed">
        <section>
          <h2 className="mb-2 text-base font-semibold text-white">1. Information We Collect</h2>
          <p>
            We collect information you provide directly, such as your username, phone number,
            and payment details when you create an account or make transactions on our platform.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-white">2. How We Use Your Information</h2>
          <p>
            Your information is used to provide and improve our services, process transactions,
            communicate with you, and ensure platform security.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-white">3. Data Security</h2>
          <p>
            We implement appropriate security measures to protect your personal data against
            unauthorized access, alteration, disclosure, or destruction.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-white">4. Data Sharing</h2>
          <p>
            We do not sell your personal information to third parties. We may share data with
            service providers who assist in operating our platform, subject to confidentiality agreements.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-white">5. Your Rights</h2>
          <p>
            You have the right to access, correct, or delete your personal data. Contact our
            support team to exercise these rights.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-white">6. Updates</h2>
          <p>
            We may update this policy from time to time. Continued use of the platform after
            changes constitutes acceptance of the updated policy.
          </p>
        </section>
      </div>
    </div>
  );
}
