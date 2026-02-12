import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-24 text-center">
      <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
        <span className="text-4xl">✅</span>
      </div>
      <h1 className="text-4xl font-bold mb-4">Payment Successful!</h1>
      <p className="text-white/60 text-lg mb-8">
        Thank you for your purchase. You&apos;ll receive a confirmation email shortly.
      </p>
      <Link
        href="/"
        className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-all inline-block"
      >
        Back to Home
      </Link>
    </div>
  );
}
