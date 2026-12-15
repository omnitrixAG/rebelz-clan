import { createContext, useContext, useEffect, useMemo, useState } from "react";

// Static approximate rates against NGN (base = 1). Not live, not the
// Shopify store's real checkout currency - Shopify always charges in
// whatever currency the store itself is set to. This only changes what
// price people SEE on the page before they click through.
export const RATES = {
  NGN: { symbol: "₦", rate: 1, label: "Naira" },
  USD: { symbol: "$", rate: 1 / 1600, label: "US Dollar" },
  GBP: { symbol: "£", rate: 1 / 2000, label: "British Pound" },
  EUR: { symbol: "€", rate: 1 / 1700, label: "Euro" },
  ZAR: { symbol: "R", rate: 1 / 88, label: "South African Rand" },
  CNY: { symbol: "¥", rate: 1 / 220, label: "Chinese Yuan" },
};

const CurrencyContext = createContext(null);

export function CurrencyProvider({ children }) {
  const [code, setCode] = useState(() => {
    try {
      return localStorage.getItem("rc_currency") || "NGN";
    } catch {
      return "NGN";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("rc_currency", code);
    } catch {
      // storage unavailable, ignore
    }
  }, [code]);

  const value = useMemo(() => ({ code, setCode }), [code]);

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency must be used inside CurrencyProvider");
  return ctx;
}

export function formatPrice(priceNGN, code) {
  const info = RATES[code] || RATES.NGN;
  const converted = priceNGN * info.rate;
  const rounded = code === "NGN" ? Math.round(converted) : Math.round(converted * 100) / 100;
  const display = rounded.toLocaleString(undefined, {
    minimumFractionDigits: code === "NGN" ? 0 : 2,
    maximumFractionDigits: code === "NGN" ? 0 : 2,
  });
  const prefix = code === "NGN" ? "" : "≈ ";
  return `${prefix}${info.symbol}${display}`;
}
