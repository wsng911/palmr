import Link from "next/link";
import { useTranslations } from "next-intl";

import { LanguageSwitcher } from "@/components/general/language-switcher";
import { ModeToggle } from "@/components/general/mode-toggle";
import { useAppInfo } from "@/contexts/app-info-context";

export function 分享Header() {
  const { app名称, appLogo } = useAppInfo();
  const t = useTranslations();

  return (
    <header class名称="w-full px-6 border-b border-default-200/50 bg-background/70 backdrop-blur-sm">
      <div class名称="mx-auto max-w-5xl sm:p-0 h-16 flex items-center justify-between">
        <Link class名称="flex items-center gap-2" href="/">
          {appLogo && <img alt={t("logo.labels.appLogo")} class名称="h-8 w-8 object-contain rounded" src={appLogo} />}
          <p class名称="font-bold text-2xl text-foreground">{app名称}</p>
        </Link>
        <div class名称="flex items-center gap-2">
          <LanguageSwitcher />
          <ModeToggle />
        </div>
      </div>
    </header>
  );
}
