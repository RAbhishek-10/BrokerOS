import React, { createContext, useContext, useState, ReactNode } from "react";

export type TenantConfig = {
  firmName: string;
  logo: string | null;
  primaryColor: string;
  accentColor: string;
  subdomain: string;
};

const defaultConfig: TenantConfig = {
  firmName: "BrokerOS Demo",
  logo: null,
  primaryColor: "#1B3A4B", // Default Deep Navy-Teal
  accentColor: "#C08A2E",  // Default Brass
  subdomain: "demo.brokeros.in",
};

type TenantContextType = {
  config: TenantConfig;
  updateConfig: (newConfig: Partial<TenantConfig>) => void;
};

const TenantContext = createContext<TenantContextType | undefined>(undefined);

export function TenantProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<TenantConfig>(defaultConfig);

  const updateConfig = (newConfig: Partial<TenantConfig>) => {
    setConfig((prev) => {
      const next = { ...prev, ...newConfig };
      // Apply CSS vars to document body for dynamic theming
      if (typeof document !== 'undefined') {
        document.body.style.setProperty('--color-primary', next.primaryColor);
        document.body.style.setProperty('--color-accent', next.accentColor);
        // Note: we'd ideally convert hex to oklch here for full tailwind compatibility, 
        // but for the mockup, just setting it will work if we use plain colors, 
        // or we'll stick to the predefined CSS vars.
      }
      return next;
    });
  };

  return (
    <TenantContext.Provider value={{ config, updateConfig }}>
      {children}
    </TenantContext.Provider>
  );
}

export function useTenant() {
  const context = useContext(TenantContext);
  if (!context) {
    throw new Error("useTenant must be used within a TenantProvider");
  }
  return context;
}
