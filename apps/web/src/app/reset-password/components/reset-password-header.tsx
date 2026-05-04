import { IconLock } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

export function Reset密码Header() {
  const t = useTranslations();

  return (
    <div class名称="space-y-2 text-center">
      <div class名称="flex items-center justify-center gap-2">
        <IconLock class名称="text-2xl" />
        <h1 class名称="text-2xl font-bold tracking-tight">{t("reset密码.header.title")}</h1>
      </div>
      <p class名称="text-default-500">{t("reset密码.header.description")}</p>
    </div>
  );
}
