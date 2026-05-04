import { IconPlus, IconRefresh, Icon搜索 } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export interface Reverse分享s搜索Props {
  searchQuery: string;
  on搜索Change: (value: string) => void;
  on创建Reverse分享: () => void;
  onRefresh: () => void;
  isRefreshing?: boolean;
  totalReverse分享s: number;
  filteredCount: number;
}

export function Reverse分享s搜索({
  searchQuery,
  on搜索Change,
  on创建Reverse分享,
  onRefresh,
  isRefreshing = false,
  totalReverse分享s,
  filteredCount,
}: Reverse分享s搜索Props) {
  const t = useTranslations();

  return (
    <div class名称="flex flex-col gap-6">
      <div class名称="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <h2 class名称="text-xl font-semibold">{t("reverse分享s.search.title")}</h2>
        <div class名称="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <Button variant="outline" size="icon" onClick={onRefresh} disabled={isRefreshing}>
            <IconRefresh class名称={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
          </Button>
          <Button onClick={on创建Reverse分享} class名称="w-full sm:w-auto">
            <IconPlus class名称="h-4 w-4" />
            {t("reverse分享s.search.createButton")}
          </Button>
        </div>
      </div>

      <div class名称="flex items-center gap-2">
        <div class名称="relative max-w-md">
          <Icon搜索 class名称="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            class名称="pl-9"
            placeholder={t("reverse分享s.search.placeholder")}
            value={searchQuery}
            onChange={(e) => on搜索Change(e.target.value)}
          />
        </div>
        {searchQuery && (
          <span class名称="text-sm text-muted-foreground">
            {t("reverse分享s.search.results", {
              filtered: filteredCount,
              total: totalReverse分享s,
            })}
          </span>
        )}
      </div>
    </div>
  );
}
