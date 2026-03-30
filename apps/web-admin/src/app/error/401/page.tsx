import Link from "next/link";

export default function Unauthorized401Page() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-muted-foreground">401</h1>
        <p className="text-lg text-muted-foreground mt-2">Unauthorized</p>
        <Link href="/login" className="text-primary hover:underline mt-4 inline-block text-sm">
          Go to Login
        </Link>
      </div>
    </div>
  );
}
