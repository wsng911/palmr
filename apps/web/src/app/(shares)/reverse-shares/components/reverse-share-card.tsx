import { useEffect, useRef, useState } from "react";
import {
  IconCheck,
  Icon复制,
  IconDotsVertical,
  Icon编辑,
  IconExternalLink,
  IconEye,
  IconFile,
  IconFileUnknown,
  IconLink,
  IconLock,
  IconLockOpen,
  IconQrcode,
  IconToggleLeft,
  IconToggleRight,
  IconTrash,
  IconX,
} from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Reverse分享 } from "../hooks/use-reverse-shares";
import { 编辑密码Modal } from "./edit-password-modal";

interface Reverse分享CardProps {
  reverse分享: Reverse分享;
  on复制Link: (reverse分享: Reverse分享) => void;
  on删除: (reverse分享: Reverse分享) => void;
  on编辑: (reverse分享: Reverse分享) => void;
  onGenerateLink: (reverse分享: Reverse分享) => void;
  onViewDetails: (reverse分享: Reverse分享) => void;
  onViewFiles: (reverse分享: Reverse分享) => void;
  onViewQrCode?: (reverse分享: Reverse分享) => void;
  onUpdateReverse分享?: (id: string, data: any) => Promise<any>;
  onToggleActive?: (id: string, isActive: boolean) => Promise<any>;
  onUpdate密码?: (id: string, data: { has密码: boolean; password?: string }) => Promise<any>;
}

export function Reverse分享Card({
  reverse分享,
  on复制Link,
  on删除,
  on编辑,
  onGenerateLink,
  onViewDetails,
  onViewFiles,
  onViewQrCode,
  onUpdateReverse分享,
  onToggleActive,
  onUpdate密码,
}: Reverse分享CardProps) {
  const t = useTranslations();
  const [origin, setOrigin] = useState("");
  const [editingField, set编辑ingField] = useState<{ field: string } | null>(null);
  const [editValue, set编辑Value] = useState("");
  const [pendingChanges, setPendingChanges] = useState<Record<string, any>>({});
  const [show密码Modal, setShow密码Modal] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  useEffect(() => {
    if (editingField && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editingField]);

  const fileCount = reverse分享.files?.length || 0;
  const hasAlias = Boolean(reverse分享.alias?.alias);
  const isExpired = reverse分享.expiration ? new Date(reverse分享.expiration) < new Date() : false;
  const has密码 = reverse分享.has密码;

  const formatFileSize = (sizeInBytes: number) => {
    if (sizeInBytes === 0) return "0 B";
    const units = ["B", "KB", "MB", "GB"];
    const k = 1024;
    const i = Math.floor(Math.log(sizeInBytes) / Math.log(k));
    return `${parseFloat((sizeInBytes / Math.pow(k, i)).toFixed(1))} ${units[i]}`;
  };

  const totalSize = reverse分享.files?.reduce((acc, file) => acc + parseInt(file.size), 0) || 0;

  const start编辑 = (field: string, currentValue: any) => {
    set编辑ingField({ field });
    set编辑Value(currentValue?.toString() || "");
  };

  const save编辑 = async () => {
    if (!editingField || !onUpdateReverse分享) return;

    const { field } = editingField;
    let processedValue: string | number | null | boolean = editValue;

    if (field === "isActive") {
      processedValue = editValue === "true";
    }

    setPendingChanges((prev) => ({
      ...prev,
      [field]: processedValue,
    }));

    try {
      await onUpdateReverse分享(reverse分享.id, { [field]: processedValue });
    } catch (error) {
      console.error("Failed to update:", error);
      setPendingChanges((prev) => {
        const newState = { ...prev };
        delete newState[field];
        return newState;
      });
    }

    set编辑ingField(null);
    set编辑Value("");
  };

  const cancel编辑 = () => {
    set编辑ingField(null);
    set编辑Value("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      save编辑();
    } else if (e.key === "Escape") {
      cancel编辑();
    }
  };

  const getDisplayValue = (field: string) => {
    const pendingChange = pendingChanges[field];
    if (pendingChange !== undefined) {
      return pendingChange;
    }
    return (reverse分享 as any)?.[field];
  };

  const handleToggleActive = async () => {
    if (onToggleActive) {
      await onToggleActive(reverse分享.id, !reverse分享.isActive);
    }
  };

  const handleToggle密码 = async () => {
    if (onUpdate密码) {
      setShow密码Modal(true);
    }
  };

  const handleOpenInNewTab = () => {
    if (hasAlias && origin) {
      const url = `${origin}/r/${reverse分享.alias?.alias}`;
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <>
      <Card class名称="group relative overflow-hidden hover:shadow-lg transition-all duration-300 bg-background/50 dark:bg-foreground/5 border border-border/50 py-1">
        <CardContent class名称="p-4 space-y-3">
          {/* Header: Nome, 状态 e Ações */}
          <div class名称="flex items-start justify-between gap-1">
            <div class名称="flex-1 min-w-0">
              {editingField?.field === "name" ? (
                <div class名称="flex items-center gap-2">
                  <Input
                    ref={inputRef}
                    value={editValue}
                    onChange={(e) => set编辑Value(e.target.value)}
                    onKeyDown={handleKeyDown}
                    class名称="h-8 text-lg font-bold border-primary/50 focus:border-primary"
                  />
                  <Button
                    size="icon"
                    variant="ghost"
                    class名称="h-6 w-6 text-green-600 hover:text-green-700"
                    onClick={save编辑}
                  >
                    <IconCheck class名称="h-3 w-3" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    class名称="h-6 w-6 text-red-600 hover:text-red-700"
                    onClick={cancel编辑}
                  >
                    <IconX class名称="h-3 w-3" />
                  </Button>
                </div>
              ) : (
                <div class名称="flex items-center gap-2 group/title">
                  {/* Bolinha de status */}
                  <div
                    class名称={`w-2 h-2 rounded-full shrink-0 shadow-sm ${
                      isExpired ? "bg-red-500" : reverse分享.isActive ? "bg-green-500" : "bg-red-500"
                    }`}
                    title={
                      isExpired
                        ? t("reverse分享s.status.expired")
                        : reverse分享.isActive
                          ? t("reverse分享s.status.active")
                          : t("reverse分享s.status.inactive")
                    }
                  />
                  <h3 class名称="text-lg font-bold text-foreground truncate">
                    {getDisplayValue("name") || t("reverse分享s.card.untitled")}
                  </h3>
                  {onUpdateReverse分享 && (
                    <Button
                      size="icon"
                      variant="ghost"
                      class名称="h-4 w-4 opacity-0 group-hover/title:opacity-100 transition-opacity text-muted-foreground hover:text-foreground"
                      onClick={() => start编辑("name", getDisplayValue("name"))}
                    >
                      <Icon编辑 class名称="h-3 w-3" />
                    </Button>
                  )}
                </div>
              )}
            </div>

            <div class名称="flex items-center gap-1">
              {hasAlias && onViewQrCode && (
                <Button
                  variant="outline"
                  size="sm"
                  class名称="h-6 w-6 p-0 hover:bg-background/80 rounded-sm"
                  onClick={() => onViewQrCode(reverse分享)}
                  title={t("reverse分享s.card.viewQrCode")}
                >
                  <IconQrcode class名称="h-3 w-3" />
                </Button>
              )}

              <Button
                variant="outline"
                size="sm"
                class名称="h-6 w-6 p-0 hover:bg-background/80 rounded-sm"
                onClick={() => onViewDetails(reverse分享)}
                title={t("reverse分享s.card.viewDetails")}
              >
                <IconEye class名称="h-3 w-3" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                class名称="h-6 w-6 p-0 hover:bg-background/80 rounded-sm"
                onClick={() => on编辑(reverse分享)}
                title={t("reverse分享s.actions.edit")}
              >
                <Icon编辑 class名称="h-3 w-3" />
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" class名称="h-6 w-6 p-0 hover:bg-background/80 rounded-sm">
                    <IconDotsVertical class名称="h-3 w-3" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onViewDetails(reverse分享)}>
                    <IconEye class名称="h-4 w-4" />
                    {t("reverse分享s.card.viewDetails")}
                  </DropdownMenuItem>

                  <DropdownMenuItem onClick={() => on复制Link(reverse分享)}>
                    <Icon复制 class名称="h-4 w-4" />
                    {t("reverse分享s.card.copyLink")}
                  </DropdownMenuItem>

                  {hasAlias && (
                    <DropdownMenuItem onClick={handleOpenInNewTab}>
                      <IconExternalLink class名称="h-4 w-4" />
                      {t("reverse分享s.card.openInNewTab")}
                    </DropdownMenuItem>
                  )}

                  {hasAlias && (
                    <DropdownMenuItem onClick={() => onGenerateLink(reverse分享)}>
                      <IconLink class名称="h-4 w-4" />
                      {hasAlias ? t("reverse分享s.card.editLink") : t("reverse分享s.card.createLink")}
                    </DropdownMenuItem>
                  )}

                  <DropdownMenuItem onClick={() => on编辑(reverse分享)}>
                    <Icon编辑 class名称="h-4 w-4" />
                    {t("reverse分享s.actions.edit")}
                  </DropdownMenuItem>

                  <DropdownMenuItem onClick={() => onViewFiles(reverse分享)}>
                    <IconFile class名称="h-4 w-4" />
                    {t("reverse分享s.actions.viewFiles")}
                  </DropdownMenuItem>

                  {hasAlias && onViewQrCode && (
                    <DropdownMenuItem onClick={() => onViewQrCode(reverse分享)}>
                      <IconQrcode class名称="h-4 w-4" />
                      {t("reverse分享s.actions.viewQrCode")}
                    </DropdownMenuItem>
                  )}

                  <DropdownMenuItem class名称="text-destructive" onClick={() => on删除(reverse分享)}>
                    <IconTrash class名称="h-4 w-4" />
                    {t("reverse分享s.card.delete")}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Descrição compacta */}
          {editingField?.field === "description" ? (
            <div class名称="flex items-center gap-2">
              <Input
                ref={inputRef}
                value={editValue}
                onChange={(e) => set编辑Value(e.target.value)}
                onKeyDown={handleKeyDown}
                class名称="h-7 text-sm border-primary/50 focus:border-primary"
                placeholder={t("reverse分享s.card.add描述Placeholder")}
              />
              <Button
                size="icon"
                variant="ghost"
                class名称="h-5 w-5 text-green-600 hover:text-green-700"
                onClick={save编辑}
              >
                <IconCheck class名称="h-3 w-3" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                class名称="h-5 w-5 text-red-600 hover:text-red-700"
                onClick={cancel编辑}
              >
                <IconX class名称="h-3 w-3" />
              </Button>
            </div>
          ) : (
            <div class名称="flex items-start gap-2 group/desc">
              <p class名称="text-xs text-muted-foreground line-clamp-1 flex-1">
                {getDisplayValue("description") || t("reverse分享s.card.no描述")}
              </p>
              {onUpdateReverse分享 && (
                <Button
                  size="icon"
                  variant="ghost"
                  class名称="h-4 w-4 opacity-0 group-hover/desc:opacity-100 transition-opacity text-muted-foreground hover:text-foreground"
                  onClick={() => start编辑("description", getDisplayValue("description"))}
                >
                  <Icon编辑 class名称="h-3 w-3" />
                </Button>
              )}
            </div>
          )}

          {/* Link em destaque */}
          {hasAlias && (
            <div
              class名称={`rounded-md p-2 ${
                reverse分享.isActive && !isExpired
                  ? "bg-primary/5 border border-primary/20"
                  : "bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800"
              }`}
            >
              <div class名称="flex items-center gap-2">
                <IconLink
                  class名称={`h-3 w-3 shrink-0 ${
                    reverse分享.isActive && !isExpired ? "text-primary" : "text-red-500"
                  }`}
                />
                <code
                  class名称={`text-xs font-mono px-2 py-1 rounded flex-1 truncate ${
                    reverse分享.isActive && !isExpired
                      ? "text-primary bg-primary/10"
                      : "text-red-500 bg-red-100 dark:bg-red-900/30"
                  }`}
                >
                  {origin}/r/{reverse分享.alias?.alias}
                </code>
                <Button
                  variant="ghost"
                  size="sm"
                  class名称={`h-5 w-5 p-0 ${
                    reverse分享.isActive && !isExpired
                      ? "text-primary hover:text-primary/80"
                      : "text-red-500 hover:text-red-600"
                  }`}
                  onClick={() => on复制Link(reverse分享)}
                  title={t("reverse分享s.card.copyLinkTitle")}
                >
                  <Icon复制 class名称="h-3 w-3" />
                </Button>
              </div>
            </div>
          )}

          {/* Grid compacto: Estatísticas + Controles */}
          <div class名称="grid grid-cols-4 gap-2">
            {/* Arquivos */}
            <Button
              variant="ghost"
              class名称="bg-muted/20 rounded-md p-2 text-center border border-border/50 hover:bg-muted/40 transition-colors h-auto"
              onClick={() => onViewFiles(reverse分享)}
              title={t("reverse分享s.actions.viewFiles")}
            >
              <div class名称="flex flex-col items-center gap-1">
                <IconFile class名称="h-4 w-4 text-blue-600" />
                <p class名称="text-xs font-medium text-foreground leading-none">{fileCount}</p>
                <p class名称="text-xs text-muted-foreground">{t("reverse分享s.labels.files")}</p>
              </div>
            </Button>

            {/* Tamanho */}
            <div class名称="bg-muted/20 rounded-md p-2 text-center border border-border/50">
              <div class名称="flex items-center justify-center mb-2">
                <IconFileUnknown class名称="h-4 w-4 text-green-600" />
              </div>
              <p class名称="text-xs font-medium text-foreground leading-none">{formatFileSize(totalSize)}</p>
              <p class名称="text-xs text-muted-foreground">{t("reverse分享s.labels.size")}</p>
            </div>

            {/* 状态 Toggle */}
            <div class名称="bg-muted/20 rounded-md overflow-hidden border border-border/50">
              {onToggleActive ? (
                <Button
                  variant="ghost"
                  class名称="w-full h-full p-2 hover:bg-muted/40 transition-colors text-center"
                  onClick={handleToggleActive}
                  title={`${t("common.click")} ${reverse分享.isActive ? t("reverse分享s.modals.details.deactivate") : t("reverse分享s.modals.details.activate")}`}
                >
                  <div class名称="flex flex-col items-center gap-1">
                    {reverse分享.isActive ? (
                      <IconToggleRight class名称="h-4 w-4 text-green-600" />
                    ) : (
                      <IconToggleLeft class名称="h-4 w-4 text-red-600" />
                    )}
                    <p class名称="text-xs font-medium leading-none">
                      {reverse分享.isActive ? t("reverse分享s.status.active") : t("reverse分享s.status.inactive")}
                    </p>
                    <p class名称="text-xs text-muted-foreground">{t("reverse分享s.labels.status")}</p>
                  </div>
                </Button>
              ) : (
                <div class名称="p-2 text-center">
                  <div class名称="flex flex-col items-center gap-1">
                    {reverse分享.isActive ? (
                      <IconToggleRight class名称="h-4 w-4 text-green-600" />
                    ) : (
                      <IconToggleLeft class名称="h-4 w-4 text-red-600" />
                    )}
                    <p class名称="text-xs font-medium leading-none">
                      {reverse分享.isActive ? t("reverse分享s.status.active") : t("reverse分享s.status.inactive")}
                    </p>
                    <p class名称="text-xs text-muted-foreground">{t("reverse分享s.labels.status")}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Proteção Toggle */}
            <div class名称="bg-muted/20 rounded-md overflow-hidden border border-border/50">
              {onUpdate密码 ? (
                <Button
                  variant="ghost"
                  class名称="w-full h-full p-2 hover:bg-muted/40 transition-colors text-center"
                  onClick={handleToggle密码}
                  title={t("reverse分享s.labels.configureProtection")}
                >
                  <div class名称="flex flex-col items-center gap-1">
                    {has密码 ? (
                      <IconLock class名称="h-4 w-4 text-yellow-600" />
                    ) : (
                      <IconLockOpen class名称="h-4 w-4 text-green-600" />
                    )}
                    <p class名称="text-xs font-medium leading-none">
                      {has密码 ? t("reverse分享s.status.protected") : t("reverse分享s.status.public")}
                    </p>
                    <p class名称="text-xs text-muted-foreground">{t("reverse分享s.labels.access")}</p>
                  </div>
                </Button>
              ) : (
                <div class名称="p-2 text-center">
                  <div class名称="flex flex-col items-center gap-1">
                    {has密码 ? (
                      <IconLock class名称="h-4 w-4 text-yellow-600" />
                    ) : (
                      <IconLockOpen class名称="h-4 w-4 text-green-600" />
                    )}
                    <p class名称="text-xs font-medium leading-none">
                      {has密码 ? t("reverse分享s.status.protected") : t("reverse分享s.status.public")}
                    </p>
                    <p class名称="text-xs text-muted-foreground">{t("reverse分享s.labels.access")}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* CTA para criar link */}
          {!hasAlias && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onGenerateLink(reverse分享)}
              class名称="w-full h-8 text-sm"
            >
              <IconLink class名称="h-3 w-3" />
              {t("reverse分享s.card.createLinkCTA")}
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Modal de Senha */}
      {show密码Modal && onUpdate密码 && (
        <编辑密码Modal
          reverse分享={reverse分享}
          isOpen={show密码Modal}
          on关闭={() => setShow密码Modal(false)}
          onUpdate密码={async (id: string, data: { has密码: boolean; password?: string }) => {
            await onUpdate密码(id, data);
            setShow密码Modal(false);
          }}
        />
      )}
    </>
  );
}
