import { IconPlus, Icon分享 } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";

interface Empty分享sStateProps {
  on创建分享: () => void;
}

export function Empty分享sState({ on创建分享 }: Empty分享sStateProps) {
  const t = useTranslations();

  return (
    <div class名称="text-center py-6 flex flex-col items-center gap-2">
      <Icon分享 class名称="w-8 h-8 text-gray-500" />
      <p class名称="text-gray-500">{t("shares.empty.message")}</p>
      <Button variant="default" size="sm" onClick={on创建分享} class名称="gap-2">
        <IconPlus class名称="h-4 w-4" />
        {t("shares.empty.createButton")}
      </Button>
    </div>
  );
}
