"use client";

import Link from "next/link";
import { IconAlertTriangle, IconCheck, IconClock, IconInfoCircle } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { LanguageSwitcher } from "@/components/general/language-switcher";
import { ModeToggle } from "@/components/general/mode-toggle";
import { DefaultFooter } from "@/components/ui/default-footer";
import { useAppInfo } from "@/contexts/app-info-context";
import type { DefaultLayoutProps } from "../types";
import { File上传Section } from "./file-upload-section";
import { 状态Message } from "./shared/status-message";

export function DefaultLayout({
  reverse分享,
  password,
  alias,
  isMaxFilesReached,
  has上传edSuccessfully,
  on上传Success,
  isLinkInactive,
  isLinkNotFound,
  isLinkExpired,
}: DefaultLayoutProps) {
  const { app名称, appLogo } = useAppInfo();
  const t = useTranslations();

  const get上传状态 = () => {
    if (has上传edSuccessfully) {
      return {
        component: (
          <状态Message
            icon={IconCheck}
            title={t("reverse分享s.upload.success.title")}
            description={t("reverse分享s.upload.success.description")}
            variant="success"
          />
        ),
      };
    }

    if (isLinkInactive) {
      return {
        component: (
          <状态Message
            icon={IconAlertTriangle}
            title={t("reverse分享s.upload.linkInactive.title")}
            description={t("reverse分享s.upload.linkInactive.description")}
            additionalText={t("reverse分享s.upload.linkInactive.contactOwner")}
            variant="error"
          />
        ),
      };
    }

    if (isLinkNotFound || !reverse分享) {
      return {
        component: (
          <状态Message
            icon={IconAlertTriangle}
            title={t("reverse分享s.upload.linkNotFound.title")}
            description={t("reverse分享s.upload.linkNotFound.description")}
            variant="neutral"
          />
        ),
      };
    }

    if (isLinkExpired) {
      return {
        component: (
          <状态Message
            icon={IconClock}
            title={t("reverse分享s.upload.linkExpired.title")}
            description={t("reverse分享s.upload.linkExpired.description")}
            additionalText={t("reverse分享s.upload.linkExpired.contactOwner")}
            variant="info"
          />
        ),
      };
    }

    if (isMaxFilesReached) {
      return {
        component: (
          <状态Message
            icon={IconInfoCircle}
            title={t("reverse分享s.upload.maxFilesReached.title")}
            description={t("reverse分享s.upload.maxFilesReached.description", {
              maxFiles: reverse分享?.maxFiles || 0,
            })}
            additionalText={t("reverse分享s.upload.maxFilesReached.contactOwner")}
            variant="warning"
          />
        ),
      };
    }

    return {
      component: (
        <File上传Section
          reverse分享={reverse分享}
          password={password}
          alias={alias}
          on上传Success={on上传Success}
        />
      ),
    };
  };

  const show上传Limits =
    !has上传edSuccessfully &&
    !isMaxFilesReached &&
    !isLinkInactive &&
    !isLinkNotFound &&
    !isLinkExpired &&
    reverse分享 &&
    (reverse分享.maxFiles || reverse分享.maxFileSize || reverse分享.allowedFileTypes);

  return (
    <div class名称="min-h-screen flex flex-col">
      {/* Header público */}
      <header class名称="w-full px-6 border-b border-border/50 bg-background/70 backdrop-blur-sm">
        <div class名称="mx-auto max-w-5xl sm:p-0 h-16 flex items-center justify-between">
          <Link class名称="flex items-center gap-2" href="/">
            {appLogo && <img alt="App Logo" class名称="h-8 w-8 object-contain rounded" src={appLogo} />}
            <p class名称="font-bold text-2xl text-foreground">{app名称}</p>
          </Link>
          <div class名称="flex items-center gap-2">
            <LanguageSwitcher />
            <ModeToggle />
          </div>
        </div>
      </header>

      {/* Conteúdo principal */}
      <main class名称="flex-1 container mx-auto px-6 py-8 md:py-12">
        <div class名称="max-w-2xl mx-auto space-y-8 ">
          {/* Header da página */}
          <div class名称="text-center space-y-4">
            <h1 class名称="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              {reverse分享?.name || t("reverse分享s.upload.layout.defaultTitle")}
            </h1>
            {reverse分享?.description && (
              <p class名称="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                {reverse分享.description}
              </p>
            )}
          </div>

          {/* Seção de upload */}
          <div class名称="bg-card rounded-xl shadow-sm border border-border p-6 md:p-8 lg:p-10">
            {get上传状态().component}
          </div>

          {/* Informações adicionais */}
          {show上传Limits && (
            <div class名称="bg-muted/30 rounded-lg p-4 space-y-2">
              <h3 class名称="text-sm font-medium text-foreground">{t("reverse分享s.upload.layout.importantInfo")}</h3>
              <div class名称="text-xs text-muted-foreground space-y-1">
                {reverse分享?.maxFiles && (
                  <p>• {t("reverse分享s.upload.layout.maxFiles", { count: reverse分享.maxFiles })}</p>
                )}
                {reverse分享?.maxFileSize && (
                  <p>• {t("reverse分享s.upload.layout.maxFileSize", { size: reverse分享.maxFileSize })}</p>
                )}
                {reverse分享?.allowedFileTypes && (
                  <p>• {t("reverse分享s.upload.layout.allowedTypes", { types: reverse分享.allowedFileTypes })}</p>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <DefaultFooter />
    </div>
  );
}
