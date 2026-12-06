import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

/**
 * Consent for loading the third-party Planway booking iframe.
 * Planway loads its own cookies and third-party scripts (incl. Meta/Facebook and Google),
 * so the iframe is only rendered after the visitor actively opts in.
 * The site itself sets no other non-essential cookies or trackers.
 */
const CONSENT_KEY = "planway-consent";
const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000; // 12 months
const LEGACY_KEYS = ["cookie-consent", "prices-open-section"];

interface StoredConsent {
  granted: true;
  timestamp: string;
}

interface CookieConsentContextType {
  planwayConsent: boolean;
  consentTimestamp: string | null;
  grantPlanwayConsent: () => void;
  revokePlanwayConsent: () => void;
}

const CookieConsentContext = createContext<CookieConsentContextType | undefined>(undefined);

const readConsent = (): StoredConsent | null => {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredConsent;
    if (!parsed.granted || Date.now() - new Date(parsed.timestamp).getTime() > CONSENT_MAX_AGE_MS) {
      localStorage.removeItem(CONSENT_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
};

export const CookieConsentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [consent, setConsent] = useState<StoredConsent | null>(() =>
    typeof window !== "undefined" ? readConsent() : null
  );

  useEffect(() => {
    try {
      LEGACY_KEYS.forEach((k) => localStorage.removeItem(k));
    } catch {
      /* ignore */
    }
  }, []);

  const grantPlanwayConsent = useCallback(() => {
    const value: StoredConsent = { granted: true, timestamp: new Date().toISOString() };
    localStorage.setItem(CONSENT_KEY, JSON.stringify(value));
    setConsent(value);
  }, []);

  const revokePlanwayConsent = useCallback(() => {
    localStorage.removeItem(CONSENT_KEY);
    setConsent(null);
  }, []);

  return (
    <CookieConsentContext.Provider
      value={{
        planwayConsent: consent !== null,
        consentTimestamp: consent?.timestamp ?? null,
        grantPlanwayConsent,
        revokePlanwayConsent,
      }}
    >
      {children}
    </CookieConsentContext.Provider>
  );
};

export const useCookieConsent = () => {
  const context = useContext(CookieConsentContext);
  if (!context) throw new Error("useCookieConsent must be used within CookieConsentProvider");
  return context;
};
