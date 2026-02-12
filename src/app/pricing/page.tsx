import PricingCard from "@/components/PricingCard";

// Replace these with your actual Creem product IDs
const PLANS = [
  {
    name: "Starter",
    price: "$9",
    interval: "month",
    productId: "prod_starter", // Replace with real Creem product ID
    features: [
      "1,000 API requests/mo",
      "Basic analytics",
      "Email support",
      "1 project",
    ],
  },
  {
    name: "Pro",
    price: "$29",
    interval: "month",
    productId: "prod_pro", // Replace with real Creem product ID
    featured: true,
    features: [
      "50,000 API requests/mo",
      "Advanced analytics",
      "Priority support",
      "Unlimited projects",
      "Custom domain",
    ],
  },
  {
    name: "Lifetime",
    price: "$199",
    interval: undefined,
    productId: "prod_lifetime", // Replace with real Creem product ID
    features: [
      "Unlimited everything",
      "All future updates",
      "1-on-1 onboarding",
      "Priority support forever",
    ],
  },
];

export default function PricingPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h1>
        <p className="text-white/50 text-lg">
          Start free, upgrade when you&apos;re ready. No hidden fees.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        {PLANS.map((plan) => (
          <PricingCard key={plan.name} {...plan} />
        ))}
      </div>
    </div>
  );
}
