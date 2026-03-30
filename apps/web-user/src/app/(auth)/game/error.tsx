"use client";

export default function GameError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 p-4">
      <h1 className="text-xl font-bold text-red-500">Game Error</h1>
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
