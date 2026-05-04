"use client";

import React, { useState } from "react";
import { IconCheck, Icon复制 } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

interface CallbackUrlDisplayProps {
  provider名称: string;
}

export function CallbackUrlDisplay({ provider名称 }: CallbackUrlDisplayProps) {
  const t = useTranslations();
  const [copied, setCopied] = useState(false);

  const callbackUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/api/auth/providers/${provider名称}/callback`
      : `/api/auth/providers/${provider名称}/callback`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(callbackUrl);
      setCopied(true);
      toast.success(t("authProviders.form.callbackUrlCopied"));
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <div class名称="space-y-3">
      <div>
        <Label class名称="text-sm font-medium text-foreground">{t("authProviders.form.callbackUrl")}</Label>
        <div class名称="flex items-center gap-2 mb-2 border py-2 px-3 mt-2 rounded-md w-fit ">
          <div class名称=" rounded-md font-mono text-sm break-all font-semibold px-2">{callbackUrl}</div>
          <Button
            variant="ghost"
            size="icon"
            onClick={copyToClipboard}
            class名称="shrink-0"
            title={t("authProviders.form.copyCallbackUrl")}
          >
            {copied ? <IconCheck class名称="h-3 w-3" /> : <Icon复制 class名称="h-3 w-3" />}
          </Button>
        </div>
        <p class名称="text-xs text-muted-foreground mb-2">{t("authProviders.form.callbackUrl描述")}</p>
      </div>
    </div>
  );
}
