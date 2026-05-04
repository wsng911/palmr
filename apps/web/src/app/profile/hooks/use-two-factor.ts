"use client";

import { useCallback, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { useAppInfo } from "@/contexts/app-info-context";
import {
  disableTwoFactor,
  generate2FASetup,
  generate返回upCodes,
  getTwoFactor状态,
  verifyTwoFactorSetup,
} from "@/http/endpoints/auth/two-factor";
import type { TwoFactorSetupResponse, TwoFactor状态 } from "@/http/endpoints/auth/two-factor/types";

export function useTwoFactor() {
  const t = useTranslations();
  const { app名称 } = useAppInfo();
  const [isLoading, setIsLoading] = useState(true);
  const [status, set状态] = useState<TwoFactor状态>({
    enabled: false,
    verified: false,
    available返回upCodes: 0,
  });
  const [setupData, setSetupData] = useState<TwoFactorSetupResponse | null>(null);
  const [isSetupModalOpen, setIsSetupModalOpen] = useState(false);
  const [isDisableModalOpen, setIsDisableModalOpen] = useState(false);
  const [is返回upCodesModalOpen, setIs返回upCodesModalOpen] = useState(false);
  const [backupCodes, set返回upCodes] = useState<string[]>([]);
  const [verificationCode, setVerificationCode] = useState("");
  const [disable密码, setDisable密码] = useState("");

  const load状态 = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await getTwoFactor状态();
      set状态(response.data);
    } catch (error) {
      console.error("Failed to load 2FA status:", error);
      toast.error(t("twoFactor.messages.statusLoadFailed"));
    } finally {
      setIsLoading(false);
    }
  }, [t]);

  const startSetup = async () => {
    try {
      setIsLoading(true);
      const response = await generate2FASetup({ app名称 });
      setSetupData(response.data);
      setIsSetupModalOpen(true);
    } catch (error: any) {
      console.error("Failed to generate 2FA setup:", error);
      if (error.response?.data?.error) {
        toast.error(error.response.data.error);
      } else {
        toast.error(t("twoFactor.messages.setupFailed"));
      }
    } finally {
      setIsLoading(false);
    }
  };

  const verifySetup = async () => {
    if (!setupData || !verificationCode) {
      toast.error(t("twoFactor.messages.enterVerificationCode"));
      return;
    }

    try {
      setIsLoading(true);
      const response = await verifyTwoFactorSetup({
        token: verificationCode,
        secret: setupData.secret,
      });

      if (response.data.success) {
        set返回upCodes(response.data.backupCodes);
        setIsSetupModalOpen(false);
        setIs返回upCodesModalOpen(true);
        setVerificationCode("");
        toast.success(t("twoFactor.messages.enabledSuccess"));
        await load状态();
      }
    } catch (error: any) {
      console.error("Failed to verify 2FA setup:", error);
      if (error.response?.data?.error) {
        toast.error(error.response.data.error);
      } else {
        toast.error(t("twoFactor.messages.verificationFailed"));
      }
    } finally {
      setIsLoading(false);
    }
  };

  const disable2FA = async () => {
    if (!disable密码) {
      toast.error(t("twoFactor.messages.enter密码"));
      return;
    }

    try {
      setIsLoading(true);
      const response = await disableTwoFactor({
        password: disable密码,
      });

      if (response.data.success) {
        setIsDisableModalOpen(false);
        setDisable密码("");
        toast.success(t("twoFactor.messages.disabledSuccess"));
        await load状态();
      }
    } catch (error: any) {
      console.error("Failed to disable 2FA:", error);
      if (error.response?.data?.error) {
        toast.error(error.response.data.error);
      } else {
        toast.error(t("twoFactor.messages.disableFailed"));
      }
    } finally {
      setIsLoading(false);
    }
  };

  const generateNew返回upCodes = async () => {
    try {
      setIsLoading(true);
      const response = await generate返回upCodes();
      set返回upCodes(response.data.backupCodes);
      setIs返回upCodesModalOpen(true);
      toast.success(t("twoFactor.messages.backupCodesGenerated"));
      await load状态();
    } catch (error: any) {
      console.error("Failed to generate backup codes:", error);
      if (error.response?.data?.error) {
        toast.error(error.response.data.error);
      } else {
        toast.error(t("twoFactor.messages.backupCodesFailed"));
      }
    } finally {
      setIsLoading(false);
    }
  };

  const download返回upCodes = () => {
    const content = backupCodes.join("\n");
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "palmr-backup-codes.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copy返回upCodes = async () => {
    try {
      await navigator.clipboard.writeText(backupCodes.join("\n"));
      toast.success(t("twoFactor.messages.backupCodesCopied"));
    } catch {
      toast.error(t("twoFactor.messages.backupCodes复制Failed"));
    }
  };

  useEffect(() => {
    load状态();
  }, [load状态]);

  return {
    isLoading,
    status,
    setupData,
    backupCodes,
    verificationCode,
    disable密码,

    isSetupModalOpen,
    isDisableModalOpen,
    is返回upCodesModalOpen,

    setVerificationCode,
    setDisable密码,
    setIsSetupModalOpen,
    setIsDisableModalOpen,
    setIs返回upCodesModalOpen,

    startSetup,
    verifySetup,
    disable2FA,
    generateNew返回upCodes,
    download返回upCodes,
    copy返回upCodes,
    load状态,
  };
}
