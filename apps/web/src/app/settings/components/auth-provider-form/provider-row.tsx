"use client";

import React from "react";
import { Icon编辑, IconGripVertical, IconTrash } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { AuthProvider, 编辑ProviderForm } from "./edit-provider-form";

interface ProviderRowProps {
  provider: AuthProvider;
  onUpdate: (updates: Partial<AuthProvider>) => void;
  on编辑: () => void;
  on删除: () => void;
  saving: boolean;
  getIcon: (provider: AuthProvider) => React.ReactNode;
  editingProvider: AuthProvider | null;
  editProvider: (data: Partial<AuthProvider>) => void;
  on取消编辑: () => void;
  editingFormData: Record<string, any>;
  set编辑ingFormData: (data: Record<string, any>) => void;
  dragHandleProps: any;
  isDragging: boolean;
  isDragDisabled: boolean;
}

export function ProviderRow({
  provider,
  onUpdate,
  on编辑,
  on删除,
  saving,
  getIcon,
  editingProvider,
  editProvider,
  on取消编辑,
  editingFormData,
  set编辑ingFormData,
  dragHandleProps,
  isDragging,
  isDragDisabled,
}: ProviderRowProps) {
  const t = useTranslations();
  const is编辑ing = editingProvider?.id === provider.id;

  return (
    <div class名称={`border rounded-lg ${isDragging ? "border-blue-300 bg-blue-50 dark:bg-blue-950/20" : ""}`}>
      <div class名称="flex items-center justify-between p-3">
        <div class名称="flex items-center gap-3">
          {!isDragDisabled ? (
            <div
              {...dragHandleProps}
              class名称="cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground transition-colors"
              title={t("authProviders.dragToReorder")}
            >
              <IconGripVertical class名称="h-4 w-4" />
            </div>
          ) : null}

          <span class名称="text-lg">{getIcon(provider)}</span>
          <div>
            <div class名称="flex items-center gap-2">
              <div
                class名称={`w-2 h-2 rounded-full ${provider.enabled ? "bg-green-500" : "bg-gray-400"}`}
                title={provider.enabled ? t("authProviders.enabled") : t("authProviders.disabled")}
              />
              <span class名称="font-medium text-sm">{provider.display名称}</span>
            </div>
            <div class名称="text-xs text-muted-foreground">
              {provider.type.toUpperCase()} • {provider.name}
              {provider.isOfficial && (
                <span class名称="text-blue-600 dark:text-blue-400"> • {t("authProviders.officialProvider")}</span>
              )}
            </div>
          </div>
        </div>
        <div class名称="flex items-center gap-1">
          <Switch checked={provider.enabled} onCheckedChange={(enabled) => onUpdate({ enabled })} disabled={saving} />
          <Button variant="ghost" size="sm" onClick={on编辑} disabled={saving} title={t("authProviders.editProvider")}>
            <Icon编辑 class名称="h-3 w-3" />
          </Button>
          {!provider.isOfficial && (
            <Button
              variant="ghost"
              size="sm"
              onClick={on删除}
              disabled={saving}
              class名称="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20"
              title={t("authProviders.deleteProvider")}
            >
              <IconTrash class名称="h-3 w-3" />
            </Button>
          )}
        </div>
      </div>

      {is编辑ing && (
        <div class名称="border-t border-border dark:border-border p-4 space-y-4 bg-muted/50 dark:bg-muted/20">
          <div class名称="flex items-center justify-between">
            <h3 class名称="font-medium text-foreground dark:text-foreground">{provider.display名称}</h3>
          </div>
          <编辑ProviderForm
            key={provider.id}
            provider={provider}
            on保存={editProvider}
            on取消={on取消编辑}
            saving={saving}
            editingFormData={editingFormData}
            set编辑ingFormData={set编辑ingFormData}
          />
        </div>
      )}
    </div>
  );
}
