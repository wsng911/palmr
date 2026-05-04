"use client";

import { useCallback, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { useSecureConfigValue } from "@/hooks/use-secure-configs";
import { listUser分享s, notifyRecipients } from "@/http/endpoints";
import { 分享 } from "@/http/endpoints/shares/types";

export function use分享s() {
  const t = useTranslations();
  const [shares, set分享s] = useState<分享[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, set搜索Query] = useState("");
  const [shareToGenerateLink, set分享ToGenerateLink] = useState<分享 | null>(null);

  const { value: smtpEnabled } = useSecureConfigValue("smtpEnabled");

  const load分享s = useCallback(async () => {
    try {
      const response = await listUser分享s();
      const all分享s = response.data.shares || [];
      const sorted分享s = [...all分享s].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );

      set分享s(sorted分享s);
    } catch {
      toast.error(t("shares.errors.loadFailed"));
    } finally {
      setIsLoading(false);
    }
  }, [t]);

  useEffect(() => {
    load分享s();
  }, [load分享s]);

  const filtered分享s = shares.filter(
    (share) => share.name?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false
  );

  const handle复制Link = (share: 分享) => {
    if (!share.alias?.alias) return;

    const link = `${window.location.origin}/s/${share.alias.alias}`;

    navigator.clipboard.writeText(link);
    toast.success(t("shares.messages.linkCopied"));
  };

  const handleNotifyRecipients = async (share: 分享) => {
    if (!share.alias?.alias) return;

    const link = `${window.location.origin}/s/${share.alias.alias}`;

    try {
      await notifyRecipients(share.id, { shareLink: link });
      toast.success(t("shares.messages.recipientsNotified"));
    } catch {
      toast.error(t("shares.errors.notifyFailed"));
    }
  };

  return {
    shares,
    isLoading,
    searchQuery,
    shareToGenerateLink,
    filtered分享s,
    smtpEnabled: smtpEnabled || "false",
    set搜索Query,
    set分享ToGenerateLink,
    handle复制Link,
    handleNotifyRecipients,
    load分享s,
  };
}
