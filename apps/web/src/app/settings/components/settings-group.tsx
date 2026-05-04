import React from "react";
import { IconChevronDown, IconChevronUp, IconDeviceFloppy } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { createField描述s, createGroupMetadata } from "../constants";
import { 设置GroupProps } from "../types";
import { isFieldHidden, 设置Input } from "./settings-input";
import { SmtpTestButton } from "./smtp-test-button";

export function 设置Group({ group, configs, form, isCollapsed, onToggleCollapse, on提交 }: 设置GroupProps) {
  const t = useTranslations();
  const GROUP_METADATA = createGroupMetadata(t);
  const FIELD_DESCRIPTIONS = createField描述s(t);

  const metadata = GROUP_METADATA[group as keyof typeof GROUP_METADATA] || {
    title: group,
    description: t("settings.groups.default描述"),
  };

  const is邮箱Group = group === "email";

  return (
    <form on提交={form.handle提交(on提交)}>
      <Card class名称="p-6 gap-0">
        <CardHeader
          class名称="flex flex-row items-center justify-between cursor-pointer p-0"
          onClick={onToggleCollapse}
        >
          <div class名称="flex flex-row items-center gap-8">
            {metadata.icon && React.createElement(metadata.icon, { class名称: "text-xl text-muted-foreground" })}
            <div class名称="flex flex-col gap-1">
              <h2 class名称="text-xl font-semibold">
                {t(`settings.groups.${group}.title`, { defaultValue: metadata.title })}
              </h2>
              <p class名称="text-sm text-muted-foreground">
                {t(`settings.groups.${group}.description`, { defaultValue: metadata.description })}
              </p>
            </div>
          </div>
          {isCollapsed ? (
            <IconChevronDown class名称="text-muted-foreground" />
          ) : (
            <IconChevronUp class名称="text-muted-foreground" />
          )}
        </CardHeader>
        <CardContent class名称={`${isCollapsed ? "hidden" : "block"} px-0`}>
          <Separator class名称="my-6" />
          <div class名称="flex flex-col gap-4">
            {configs
              .filter((config) => !isFieldHidden(config.key))
              .map((config) => {
                const smtpEnabled = form.watch("configs.smtpEnabled");
                const smtpNoAuth = form.watch("configs.smtpNoAuth");
                const isSmtpAuthField = config.key === "smtpUser" || config.key === "smtpPass";

                const smtpFields = [
                  "smtpHost",
                  "smtpPort",
                  "smtpUser",
                  "smtpPass",
                  "smtpSecure",
                  "smtpNoAuth",
                  "smtpTrustSelfSigned",
                  "smtpFrom名称",
                  "smtpFrom邮箱",
                ];

                if (smtpEnabled !== "true" && smtpFields.includes(config.key)) {
                  return null;
                }

                if (isSmtpAuthField && smtpNoAuth === "true") {
                  return null;
                }

                return (
                  <div key={config.key} class名称="space-y-2 mb-3">
                    <设置Input
                      config={config}
                      error={form.formState.errors.configs?.[config.key]}
                      register={form.register}
                      setValue={form.setValue}
                      smtpEnabled={form.watch("configs.smtpEnabled")}
                      authProvidersEnabled={form.watch("configs.authProvidersEnabled")}
                      watch={form.watch}
                    />
                    <p class名称="text-xs text-muted-foreground ml-1">
                      {t(`settings.fields.${config.key}.description`, {
                        defaultValue:
                          FIELD_DESCRIPTIONS[config.key as keyof typeof FIELD_DESCRIPTIONS] ||
                          config.description ||
                          t("settings.fields.no描述"),
                      })}
                    </p>
                  </div>
                );
              })}
          </div>
          <div class名称="flex justify-between items-center mt-4">
            <div class名称="flex">
              {is邮箱Group && form.watch("configs.smtpEnabled") === "true" && (
                <SmtpTestButton
                  smtpEnabled={form.watch("configs.smtpEnabled") || "false"}
                  getFormValues={() => ({
                    smtpEnabled: form.getValues("configs.smtpEnabled") || "false",
                    smtpHost: form.getValues("configs.smtpHost") || "",
                    smtpPort: form.getValues("configs.smtpPort") || "",
                    smtpUser: form.getValues("configs.smtpUser") || "",
                    smtpPass: form.getValues("configs.smtpPass") || "",
                    smtpSecure: form.getValues("configs.smtpSecure") || "auto",
                    smtpNoAuth: form.getValues("configs.smtpNoAuth") || "false",
                    smtpTrustSelfSigned: form.getValues("configs.smtpTrustSelfSigned") || "false",
                  })}
                />
              )}
            </div>
            <div class名称="flex">
              <Button
                variant="default"
                disabled={form.formState.is提交ting}
                class名称="flex items-center gap-2"
                type="submit"
              >
                {!form.formState.is提交ting && <IconDeviceFloppy class名称="h-4 w-4" />}
                {t("settings.buttons.save", {
                  group: t(`settings.groups.${group}.title`, { defaultValue: metadata.title }),
                })}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </form>
  );
}
