"use client";

import { createContext, useContext, useState } from "react";

type Currency = "NGN" | "USD";

const CurrencyContext = createContext<{
  currency: Currency;
  toggle: () => void;
}>({ currency: "NGN", toggle: () => {} });

export function useCurrency() {
  return useContext(CurrencyContext);
}

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState<Currency>("NGN");

  function toggle() {
    setCurrency((c) => (c === "NGN" ? "USD" : "NGN"));
  }

  return (
    <CurrencyContext value={{ currency, toggle }}>
      {children}
    </CurrencyContext>
  );
}

export function CurrencyToggleButton() {
  const { currency, toggle } = useCurrency();

  return (
    <button
      onClick={toggle}
      style={{ cursor: "pointer" }}
      className="text-sm font-medium border border-deep px-3 py-1 rounded-full hover:border-white hover:text-white transition-colors"
    >
      {currency === "NGN" ? "₦ NGN" : "$ USD"}
    </button>
  );
}
