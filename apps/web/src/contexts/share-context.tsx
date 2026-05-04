"use client";

import { createContext, useContext, useEffect, useState } from "react";

import { useSecureConfigValue } from "@/hooks/use-secure-configs";

interface 分享ContextType {
  smtpEnabled: string;
  refresh分享Context: () => Promise<void>;
}

const 分享Context = createContext<分享ContextType>({
  smtpEnabled: "false",
  refresh分享Context: async () => {},
});

export function 分享Provider({ children }: { children: React.ReactNode }) {
  const [smtpEnabled, setSmtpEnabled] = useState("false");
  const { value: smtpValue, reload: reloadSmtpConfig } = useSecureConfigValue("smtpEnabled");

  useEffect(() => {
    if (smtpValue !== null) {
      setSmtpEnabled(smtpValue);
    }
  }, [smtpValue]);

  const refresh分享Context = async () => {
    await reloadSmtpConfig();
  };

  return <分享Context.Provider value={{ smtpEnabled, refresh分享Context }}>{children}</分享Context.Provider>;
}

export const use分享Context = () => useContext(分享Context);
