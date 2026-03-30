"use client";

import { useEffect, useState } from "react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!token) {
      window.location.href = "/signin";
      return;
    }
    setChecked(true);
  }, []);

  if (!checked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 flex h-14 items-center justify-between border-b border-border bg-surface px-4">
        <span className="gradient-text-tr text-lg font-bold font-heading">LK68</span>
      </header>

      {/* Main content */}
      <main className="flex-1 pb-16">{children}</main>

      {/* Bottom navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-14 items-center justify-around border-t border-border bg-surface">
        <a href="/" className="flex flex-col items-center text-xs text-gray-400">Home</a>
        <a href="/deposit" className="flex flex-col items-center text-xs text-gray-400">Deposit</a>
        <a href="/withdraw" className="flex flex-col items-center text-xs text-gray-400">Withdraw</a>
        <a href="/wallet" className="flex flex-col items-center text-xs text-gray-400">Wallet</a>
        <a href="/profile" className="flex flex-col items-center text-xs text-gray-400">Profile</a>
      </nav>
    </div>
  );
}
