import CheckoutButton from "./CheckoutButton";

interface PricingCardProps {
  name: string;
  price: string;
  interval?: string;
  features: string[];
  productId: string;
  featured?: boolean;
}

export default function PricingCard({
  name,
  price,
  interval,
  features,
  productId,
  featured = false,
}: PricingCardProps) {
  return (
    <div
      className={`relative rounded-2xl p-8 ${
        featured
          ? "bg-orange-500/10 border-2 border-orange-500 scale-105"
          : "bg-white/5 border border-white/10"
      }`}
    >
      {featured && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-sm font-bold px-4 py-1 rounded-full">
          Popular
        </span>
      )}
      <h3 className="text-xl font-bold text-white mb-2">{name}</h3>
      <div className="mb-6">
        <span className="text-4xl font-bold text-white">{price}</span>
        {interval && (
          <span className="text-white/50 ml-1">/{interval}</span>
        )}
      </div>
      <ul className="space-y-3 mb-8">
        {features.map((f, i) => (
          <li key={i} className="flex items-center gap-2 text-white/70">
            <span className="text-orange-500">✓</span>
            {f}
          </li>
        ))}
      </ul>
      <CheckoutButton
        productId={productId}
        label={featured ? "Get Started" : "Choose Plan"}
        className="w-full"
      />
    </div>
  );
}
