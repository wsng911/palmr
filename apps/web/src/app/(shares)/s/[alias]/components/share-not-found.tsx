import { IconLock } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Card, CardContent } from "@/components/ui/card";

export function 分享NotFound() {
  const t = useTranslations();

  return (
    <Card>
      <CardContent>
        <div class名称="flex flex-col items-center gap-4 mb-6">
          <div class名称="w-20 h-20 rounded-full bg-destructive/20 flex items-center justify-center">
            <IconLock class名称="w-10 h-10 text-destructive" />
          </div>
          <h2 class名称="text-2xl font-semibold text-destructive">{t("share.notFound.title")}</h2>
        </div>
        <div class名称="text-center pb-8">
          <p class名称="text-lg text-muted-foreground">{t("share.notFound.description")}</p>
        </div>
      </CardContent>
    </Card>
  );
}
