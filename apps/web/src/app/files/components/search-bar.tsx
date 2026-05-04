import { Icon搜索 } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Input } from "@/components/ui/input";
import type { 搜索BarProps } from "../types";

export function 搜索Bar({
  searchQuery,
  on搜索,
  totalFiles,
  totalFolders = 0,
  filteredCount,
  filteredFolders = 0,
}: 搜索BarProps) {
  const t = useTranslations();

  const totalItems = totalFiles + totalFolders;
  const filteredItems = filteredCount + filteredFolders;

  return (
    <div class名称="flex items-center gap-2">
      <div class名称="relative max-w-xs">
        <Icon搜索 class名称="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          class名称="pl-9"
          placeholder={t("searchBar.placeholder")}
          value={searchQuery}
          onChange={(e) => on搜索(e.target.value)}
        />
      </div>
      {searchQuery && (
        <span class名称="text-sm text-muted-foreground">
          {t("searchBar.results", { filtered: filteredItems, total: totalItems })}
        </span>
      )}
    </div>
  );
}
