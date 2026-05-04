"use client";

import { IconToggleLeft, IconToggleRight } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

interface Reverse分享StatsProps {
  filesCount: number;
  maxFiles: number | null;
  isActive: boolean;
}

export function Reverse分享Stats({ filesCount, maxFiles, isActive }: Reverse分享StatsProps) {
  const t = useTranslations();

  return (
    <div class名称="grid grid-cols-3 gap-3">
      <div class名称="text-center p-2 bg-muted/30 rounded-lg">
        <p class名称="text-lg font-semibold text-green-600">{filesCount}</p>
        <p class名称="text-xs text-muted-foreground">{t("reverse分享s.labels.filesReceived")}</p>
      </div>
      <div class名称="text-center p-2 bg-muted/30 rounded-lg">
        <p class名称="text-lg font-semibold text-blue-600">{maxFiles || "∞"}</p>
        <p class名称="text-xs text-muted-foreground">{t("reverse分享s.labels.fileLimit")}</p>
      </div>
      <div class名称="text-center p-2 bg-muted/30 rounded-lg">
        <div class名称="flex items-center justify-center gap-1">
          {isActive ? (
            <IconToggleRight class名称="h-5 w-5 text-green-600" />
          ) : (
            <IconToggleLeft class名称="h-5 w-5 text-red-600" />
          )}
        </div>
        <p class名称="text-xs text-muted-foreground">
          {isActive ? t("reverse分享s.status.active") : t("reverse分享s.status.inactive")}
        </p>
      </div>
    </div>
  );
}
