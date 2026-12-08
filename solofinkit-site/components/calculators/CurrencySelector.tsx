"use client";

export type CurrencyCode = "USD" | "EUR" | "GBP" | "CAD" | "AUD";

export const CURRENCY_OPTIONS: { code: CurrencyCode; label: string }[] = [
  { code: "USD", label: "USD ($)" },
  { code: "EUR", label: "EUR (€)" },
  { code: "GBP", label: "GBP (£)" },
  { code: "CAD", label: "CAD ($)" },
  { code: "AUD", label: "AUD ($)" },
];

export function formatCurrency(value: number, currency: CurrencyCode): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export default function CurrencySelector({
  value,
  onChange,
}: {
  value: CurrencyCode;
  onChange: (currency: CurrencyCode) => void;
}) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      Display currency
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as CurrencyCode)}
        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5"
      >
        {CURRENCY_OPTIONS.map((option) => (
          <option key={option.code} value={option.code}>{option.label}</option>
        ))}
      </select>
    </label>
  );
}
