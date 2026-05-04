"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";

import { useSecureConfigValue } from "@/hooks/use-secure-configs";
import packageJson from "../../../../../../package.json";

const { version } = packageJson;

export function TransparentFooter() {
  const t = useTranslations();
  const { value: hideVersion } = useSecureConfigValue("hideVersion");

  const shouldHideVersion = hideVersion === "true";

  return (
    <footer class名称="absolute bottom-0 left-0 right-0 z-50 w-full flex items-center justify-center py-3 h-16 pointer-events-none">
      <div class名称="flex flex-col items-center pointer-events-auto">
        <Link
          target="_blank"
          class名称="flex items-center gap-1 text-white/80 hover:text-primary transition-colors"
          href="https://kyantech.com.br"
          title={t("footer.kyanHomepage")}
        >
          <span class名称="text-white/70 text-xs sm:text-sm">{t("footer.poweredBy")}</span>
          <p class名称="text-primary text-xs sm:text-sm font-medium cursor-pointer hover:text-primary/80">
            Kyantech Solutions
          </p>
        </Link>
        {!shouldHideVersion && <span class名称="text-white text-[11px] mt-1">v{version}</span>}
      </div>
    </footer>
  );
}
