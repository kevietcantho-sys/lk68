"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-4">
      <h1 className="text-xl font-bold text-red-500">Something went wrong</h1>
      <p className="text-sm text-gray-400">{error.message}</p>
      <button
        onClick={reset}
        className="bg-btn-gradient rounded-lg px-6 py-2 text-sm font-semibold text-white"
      >
        Try again
      </button>
    </div>
  );
}
