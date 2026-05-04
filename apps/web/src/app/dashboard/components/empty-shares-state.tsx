import { IconPlus, Icon分享 } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";

export function Empty分享sState({ on创建 }: { on创建: () => void }) {
  const t = useTranslations();

  return (
    <div class名称="flex flex-col items-center justify-center py-8 gap-4">
      <Icon分享 class名称="h-10 w-10 text-gray-500" />
      <div class名称="text-center">
        <p class名称="text-gray-500 mb-4">{t("recent分享s.no分享s")}</p>
        <Button variant="outline" size="sm" onClick={on创建}>
          <IconPlus class名称="h-4 w-4" />
          {t("recent分享s.createFirst")}
        </Button>
      </div>
    </div>
  );
}
