import Link from "next/link";

export default function NotFound404Page() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-muted-foreground">404</h1>
        <p className="text-lg text-muted-foreground mt-2">Page Not Found</p>
        <Link href="/" className="text-primary hover:underline mt-4 inline-block text-sm">
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
