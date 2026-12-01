import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PayPal International Fee Calculator",
  description:
    "Calculate PayPal international payment fees, currency conversion costs, net payouts, and reverse invoice amounts for cross-border payments.",
  alternates: {
    canonical:
      "https://www.solofinkit.com/paypal-international-fee-calculator",
  },
  openGraph: {
    title: "PayPal International Fee Calculator",
    description:
      "Estimate PayPal cross-border fees, FX costs, and your final net payout.",
    url: "https://www.solofinkit.com/paypal-international-fee-calculator",
    siteName: "SoloFinKit",
    type: "website",
  },
};

export default function CalculatorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
