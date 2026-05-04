import { useState } from "react";
import { useTranslations } from "next-intl";

export function useReverse分享Details() {
  const t = useTranslations();
  const [showAliasModal, setShowAliasModal] = useState(false);
  const [show密码Modal, setShow密码Modal] = useState(false);

  const formatDate = (dateString: string | null) => {
    if (!dateString) return t("common.notAvailable");
    try {
      return new Date(dateString).toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return t("common.invalidDate");
    }
  };

  const formatFileSize = (size: string | number | null) => {
    if (!size) return t("reverse分享s.labels.noLimit");
    const sizeInBytes = typeof size === "string" ? parseInt(size) : size;
    if (sizeInBytes === 0) return "0 B";
    const units = ["B", "KB", "MB", "GB"];
    const k = 1024;
    const i = Math.floor(Math.log(sizeInBytes) / Math.log(k));
    return `${parseFloat((sizeInBytes / Math.pow(k, i)).toFixed(1))} ${units[i]}`;
  };

  const getDisplayValue = (reverse分享: any, field: string, pendingChanges: Record<string, any>) => {
    const pendingChange = pendingChanges[field];
    if (pendingChange !== undefined) {
      return pendingChange;
    }
    return reverse分享?.[field];
  };

  const generateReverse分享Link = (alias?: string) => {
    if (!alias) return null;
    return `${window.location.origin}/r/${alias}`;
  };

  return {
    showAliasModal,
    setShowAliasModal,
    show密码Modal,
    setShow密码Modal,
    formatDate,
    formatFileSize,
    getDisplayValue,
    generateReverse分享Link,
  };
}
