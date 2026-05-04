"use client";

import React, { useState } from "react";
import { IconChevronDown, IconChevronUp, Icon设置 } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { renderIconBy名称 } from "@/components/ui/icon-picker";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useAuthProviders } from "../../hooks/use-auth-providers";
import { 添加ProviderForm } from "./add-provider-form";
import { AuthProvider删除Modal } from "./auth-provider-delete-modal";
import { ProviderList } from "./provider-list";

export function AuthProviders设置() {
  const t = useTranslations();

  const [isCollapsed, setIsCollapsed] = useState(true);
  const [show添加Form, setShow添加Form] = useState(false);

  const {
    providers,
    loading,
    saving,
    editingProvider,
    editingFormData,
    hideDisabledProviders,
    providerTo删除,
    isDeleting,
    enabledCount,
    filteredProviders,
    updateProvider,
    addProvider,
    editProvider,
    deleteProvider,
    handleDragEnd,
    handleHideDisabledProvidersChange,
    handle编辑Provider,
    handle删除Provider,
    handle取消编辑,
    set编辑ingFormData,
    setProviderTo删除,
  } = useAuthProviders();

  const getProviderIcon = (provider: any) => {
    const icon名称 = provider.icon || "FaCog";
    return renderIconBy名称(icon名称, "w-5 h-5");
  };

  const handleToggle添加Form = () => {
    setShow添加Form(!show添加Form);
  };

  const handle确认删除 = async () => {
    if (providerTo删除) {
      await deleteProvider(providerTo删除.id);
    }
  };

  return (
    <Card class名称="p-6 gap-0">
      <CardHeader
        class名称="flex flex-row items-center justify-between cursor-pointer p-0"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        <div class名称="flex flex-row items-center gap-8">
          <Icon设置 class名称="text-xl text-muted-foreground" />
          <div class名称="flex flex-col gap-1">
            <h2 class名称="text-xl font-semibold">{t("authProviders.title")}</h2>
            <p class名称="text-sm text-muted-foreground">
              {t("authProviders.description")}
              {enabledCount > 0 && (
                <Badge variant="secondary" class名称="ml-2">
                  {t("authProviders.enabledCount", { count: enabledCount })}
                </Badge>
              )}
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

        {loading ? (
          <div class名称="flex items-center justify-center py-8">
            <Icon设置 class名称="h-6 w-6 animate-spin" />
            {t("authProviders.loadingProviders")}
          </div>
        ) : (
          <div class名称="space-y-4">
            <div class名称={show添加Form ? "space-y-4" : "flex justify-between items-center"}>
              <div class名称="text-sm text-muted-foreground">
                {hideDisabledProviders
                  ? t("authProviders.enabledOfTotal", { enabled: filteredProviders.length, total: providers.length })
                  : t("authProviders.providersConfigured", { count: providers.length })}
              </div>

              <添加ProviderForm
                show添加Form={show添加Form}
                onToggleForm={handleToggle添加Form}
                on添加Provider={addProvider}
                saving={saving === "new"}
              />
            </div>

            {providers.length > 0 && (
              <div class名称="flex items-center space-x-2 py-2">
                <Checkbox
                  id="hideDisabledProviders"
                  checked={hideDisabledProviders}
                  onCheckedChange={handleHideDisabledProvidersChange}
                />
                <Label htmlFor="hideDisabledProviders" class名称="text-sm cursor-pointer">
                  {t("authProviders.hideDisabledProviders")}
                </Label>
              </div>
            )}

            <ProviderList
              providers={providers}
              filteredProviders={filteredProviders}
              hideDisabledProviders={hideDisabledProviders}
              onDragEnd={handleDragEnd}
              onUpdateProvider={updateProvider}
              on编辑Provider={handle编辑Provider}
              on删除Provider={handle删除Provider}
              saving={saving}
              getIcon={getProviderIcon}
              editingProvider={editingProvider}
              editProvider={editProvider}
              on取消编辑={handle取消编辑}
              editingFormData={editingFormData}
              set编辑ingFormData={set编辑ingFormData}
            />
          </div>
        )}

        <AuthProvider删除Modal
          provider={providerTo删除}
          isOpen={!!providerTo删除}
          on确认={handle确认删除}
          on关闭={() => setProviderTo删除(null)}
          isDeleting={isDeleting}
        />
      </CardContent>
    </Card>
  );
}
