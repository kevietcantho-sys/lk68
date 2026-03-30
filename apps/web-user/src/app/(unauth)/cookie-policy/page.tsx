'use client';

import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { ArrowLeft } from 'lucide-react';

export default function CookiePolicyPage() {
  const tPolicy = useTranslations('policy');
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background p-4">
      <button onClick={() => router.back()} className="mb-4 flex items-center gap-1 text-sm text-gray-400">
        <ArrowLeft size={18} /> {tPolicy('cookiePolicy')}
      </button>

      <h1 className="mb-6 text-xl font-bold">{tPolicy('cookiePolicy')}</h1>

      <div className="space-y-4 text-sm text-gray-300 leading-relaxed">
        <section>
          <h2 className="mb-2 text-base font-semibold text-white">1. What Are Cookies</h2>
          <p>
            Cookies are small text files stored on your device when you visit our platform.
            They help us provide a better user experience by remembering your preferences.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-white">2. How We Use Cookies</h2>
          <p>
            We use cookies for authentication, storing your language preferences, and
            maintaining your session while using the platform.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-white">3. Essential Cookies</h2>
          <p>
            These cookies are necessary for the platform to function properly. They include
            session tokens and security-related cookies that cannot be disabled.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-white">4. Managing Cookies</h2>
          <p>
            You can manage cookie preferences through your browser settings. Note that
            disabling certain cookies may affect platform functionality.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-white">5. Updates</h2>
          <p>
            This cookie policy may be updated periodically. We encourage you to review
            this page regularly for any changes.
          </p>
        </section>
      </div>
    </div>
  );
}
