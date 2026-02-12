import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-24 text-center">
      <h1 className="text-5xl font-bold mb-6">
        Accept Payments with{" "}
        <span className="text-orange-500">Creem</span>
      </h1>
      <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">
        Lower fees, faster setup, built for indie hackers. Integrate payments
        into your Next.js app in minutes — not days.
      </p>
      <div className="flex gap-4 justify-center">
        <Link
          href="/pricing"
          className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-all"
        >
          View Pricing
        </Link>
        <a
          href="https://github.com/Manuelreyesbravo/creem-nextjs-payments"
          target="_blank"
          className="px-8 py-4 border border-white/20 hover:border-white/40 text-white font-semibold rounded-lg transition-all"
        >
          View Code →
        </a>
      </div>

      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
        <div className="p-6 rounded-xl bg-white/5 border border-white/10">
          <div className="text-2xl mb-3">⚡</div>
          <h3 className="font-bold mb-2">5 Min Setup</h3>
          <p className="text-white/50 text-sm">
            Get your API key, install the SDK, and start accepting payments.
          </p>
        </div>
        <div className="p-6 rounded-xl bg-white/5 border border-white/10">
          <div className="text-2xl mb-3">💰</div>
          <h3 className="font-bold mb-2">Lower Fees</h3>
          <p className="text-white/50 text-sm">
            2.9% + $0.30 per transaction. 0% fees on your first $1,000.
          </p>
        </div>
        <div className="p-6 rounded-xl bg-white/5 border border-white/10">
          <div className="text-2xl mb-3">🌍</div>
          <h3 className="font-bold mb-2">Merchant of Record</h3>
          <p className="text-white/50 text-sm">
            Tax compliance, VAT, fraud prevention — all handled for you.
          </p>
        </div>
      </div>
    </div>
  );
}
