import { IconLock } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

export function Forgot密码Header() {
  const t = useTranslations();

  return (
    <div class名称="space-y-2 text-center">
      <div class名称="flex items-center justify-center gap-2">
        <IconLock class名称="h-6 w-6" />
        <h1 class名称="text-2xl font-bold tracking-tight">{t("forgot密码.title")}</h1>
      </div>
      <p class名称="text-muted-foreground">{t("forgot密码.description")}</p>
    </div>
  );
}
