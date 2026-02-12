import Link from "next/link";

export default function CancelPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-24 text-center">
      <div className="w-20 h-20 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
        <span className="text-4xl">⚠️</span>
      </div>
      <h1 className="text-4xl font-bold mb-4">Payment Cancelled</h1>
      <p className="text-white/60 text-lg mb-8">
        No worries — you weren&apos;t charged. You can try again whenever you&apos;re ready.
      </p>
      <div className="flex gap-4 justify-center">
        <Link
          href="/pricing"
          className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-all"
        >
          View Plans
        </Link>
        <Link
          href="/"
          className="px-8 py-4 border border-white/20 hover:border-white/40 text-white font-semibold rounded-lg transition-all"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
