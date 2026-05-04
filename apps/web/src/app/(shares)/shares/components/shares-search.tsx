import { IconPlus, Icon搜索 } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 分享s搜索Props } from "../types";

export function 分享s搜索({
  searchQuery,
  on搜索Change,
  on创建分享,
  total分享s,
  filteredCount,
}: 分享s搜索Props) {
  const t = useTranslations();

  return (
    <div class名称="flex flex-col gap-6">
      <div class名称="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <h2 class名称="text-xl font-semibold">{t("shares.search.title")}</h2>
        <Button onClick={on创建分享} class名称="w-full sm:w-auto">
          <IconPlus class名称="h-4 w-4" />
          {t("shares.search.createButton")}
        </Button>
      </div>

      <div class名称="flex items-center gap-2">
        <div class名称="relative max-w-xs">
          <Icon搜索 class名称="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            class名称="pl-9"
            placeholder={t("shares.search.placeholder")}
            value={searchQuery}
            onChange={(e) => on搜索Change(e.target.value)}
          />
        </div>
        {searchQuery && (
          <span class名称="text-sm text-muted-foreground">
            {t("shares.search.results", {
              filtered: filteredCount,
              total: total分享s,
            })}
          </span>
        )}
      </div>
    </div>
  );
}
