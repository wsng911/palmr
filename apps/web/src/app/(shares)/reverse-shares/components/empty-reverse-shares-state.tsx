import { IconPlus, Icon上传 } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";

interface EmptyReverse分享sStateProps {
  on创建Reverse分享: () => void;
}

export function EmptyReverse分享sState({ on创建Reverse分享 }: EmptyReverse分享sStateProps) {
  const t = useTranslations();

  return (
    <div class名称="flex flex-col items-center justify-center py-12 text-center">
      <div class名称="mb-6">
        <div class名称="mx-auto w-20 h-20 bg-muted rounded-full flex items-center justify-center">
          <Icon上传 class名称="h-10 w-10 text-muted-foreground" />
        </div>
      </div>

      <div class名称="space-y-2 mb-6">
        <h3 class名称="text-lg font-semibold">{t("reverse分享s.empty.title")}</h3>
        <p class名称="text-muted-foreground max-w-md">{t("reverse分享s.empty.description")}</p>
      </div>

      <Button onClick={on创建Reverse分享}>
        <IconPlus class名称="h-4 w-4" />
        {t("reverse分享s.empty.createButton")}
      </Button>
    </div>
  );
}
