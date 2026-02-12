import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Creem + Next.js Payments",
  description: "Complete guide to integrating Creem payments in Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#050508] text-white antialiased`}>
        <nav className="border-b border-white/10 px-6 py-4">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <a href="/" className="text-lg font-bold">
              Creem<span className="text-orange-500">Pay</span>
            </a>
            <div className="flex gap-6 text-sm text-white/60">
              <a href="/pricing" className="hover:text-white transition">Pricing</a>
              <a href="https://docs.creem.io" target="_blank" className="hover:text-white transition">Docs</a>
            </div>
          </div>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
