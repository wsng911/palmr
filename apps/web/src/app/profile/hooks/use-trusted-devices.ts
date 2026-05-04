"use client";

import { useCallback, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { getTrustedDevices, removeAllTrustedDevices, removeTrustedDevice } from "@/http/endpoints";
import type { TrustedDevice } from "@/http/endpoints/auth/trusted-devices/types";

export function useTrustedDevices() {
  const t = useTranslations();
  const [isLoading, setIsLoading] = useState(true);
  const [devices, setDevices] = useState<TrustedDevice[]>([]);
  const [is移除ModalOpen, setIs移除ModalOpen] = useState(false);
  const [is移除AllModalOpen, setIs移除AllModalOpen] = useState(false);
  const [deviceTo移除, setDeviceTo移除] = useState<TrustedDevice | null>(null);
  const [isRemoving, setIsRemoving] = useState(false);

  const loadDevices = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await getTrustedDevices();
      setDevices(response.devices);
    } catch (error) {
      toast.error(t("twoFactor.trustedDevices.loadFailed"));
      console.error("Failed to load trusted devices:", error);
    } finally {
      setIsLoading(false);
    }
  }, [t]);

  const handle移除Device = useCallback(async (device: TrustedDevice) => {
    setDeviceTo移除(device);
    setIs移除ModalOpen(true);
  }, []);

  const confirm移除Device = useCallback(async () => {
    if (!deviceTo移除) return;

    try {
      setIsRemoving(true);
      await removeTrustedDevice({ deviceId: deviceTo移除.id });
      toast.success(t("twoFactor.trustedDevices.device移除d"));
      await loadDevices();
      setIs移除ModalOpen(false);
      setDeviceTo移除(null);
    } catch (error) {
      toast.error(t("twoFactor.trustedDevices.removeFailed"));
      console.error("Failed to remove trusted device:", error);
    } finally {
      setIsRemoving(false);
    }
  }, [deviceTo移除, t, loadDevices]);

  const handle移除AllDevices = useCallback(() => {
    setIs移除AllModalOpen(true);
  }, []);

  const confirm移除AllDevices = useCallback(async () => {
    try {
      setIsRemoving(true);
      await removeAllTrustedDevices();
      toast.success(t("twoFactor.trustedDevices.allDevices移除d"));
      await loadDevices();
      setIs移除AllModalOpen(false);
    } catch (error) {
      toast.error(t("twoFactor.trustedDevices.removeAllFailed"));
      console.error("Failed to remove all trusted devices:", error);
    } finally {
      setIsRemoving(false);
    }
  }, [t, loadDevices]);

  const formatDevice名称 = useCallback(
    (device: TrustedDevice) => {
      const userAgent = device.userAgent;

      let deviceInfo = t("twoFactor.device名称s.unknownDevice");

      if (!userAgent) {
        return deviceInfo;
      }

      if (userAgent.includes("Chrome")) {
        deviceInfo = t("twoFactor.device名称s.browsers.chrome");
      } else if (userAgent.includes("Firefox")) {
        deviceInfo = t("twoFactor.device名称s.browsers.firefox");
      } else if (userAgent.includes("Safari") && !userAgent.includes("Chrome")) {
        deviceInfo = t("twoFactor.device名称s.browsers.safari");
      } else if (userAgent.includes("Edge")) {
        deviceInfo = t("twoFactor.device名称s.browsers.edge");
      }

      if (userAgent.includes("Windows")) {
        deviceInfo += t("twoFactor.device名称s.platforms.windows");
      } else if (userAgent.includes("Mac")) {
        deviceInfo += t("twoFactor.device名称s.platforms.macos");
      } else if (userAgent.includes("Linux")) {
        deviceInfo += t("twoFactor.device名称s.platforms.linux");
      } else if (userAgent.includes("iPhone")) {
        deviceInfo += t("twoFactor.device名称s.platforms.iphone");
      } else if (userAgent.includes("Android")) {
        deviceInfo += t("twoFactor.device名称s.platforms.android");
      }

      return deviceInfo;
    },
    [t]
  );

  const formatDate = useCallback((dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }, []);

  useEffect(() => {
    loadDevices();
  }, [loadDevices]);

  return {
    isLoading,
    devices,
    is移除ModalOpen,
    is移除AllModalOpen,
    deviceTo移除,
    isRemoving,
    setIs移除ModalOpen,
    setIs移除AllModalOpen,
    handle移除Device,
    confirm移除Device,
    handle移除AllDevices,
    confirm移除AllDevices,
    formatDevice名称,
    formatDate,
    loadDevices,
  };
}
