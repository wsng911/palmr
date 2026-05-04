"use client";

import { useEffect, useState } from "react";
import {
  Icon复制,
  Icon下载,
  Icon编辑,
  IconLink,
  IconLock,
  IconLockOpen,
  IconToggleLeft,
  IconToggleRight,
} from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import QRCode from "react-qr-code";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  Dialog描述,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useReverse分享Details } from "../hooks/use-reverse-share-details";
import { Reverse分享 } from "../hooks/use-reverse-shares";
import { 编辑密码Modal } from "./edit-password-modal";
import { 编辑ableField } from "./editable-field";
import { FileSizeInput } from "./file-size-input";
import { FileTypesTagsInput } from "./file-types-tags-input";
import { GenerateAliasModal } from "./generate-alias-modal";
import { ReceivedFilesSection } from "./received-files-section";
import { Reverse分享Stats } from "./reverse-share-stats";

interface Reverse分享DetailsModalProps {
  reverse分享: Reverse分享 | null;
  isOpen: boolean;
  on关闭: () => void;
  onUpdateReverse分享?: (id: string, data: any) => Promise<void>;
  on创建Alias?: (reverse分享Id: string, alias: string) => Promise<void>;
  on复制Link?: (reverse分享: Reverse分享) => void;
  onToggleActive?: (id: string, isActive: boolean) => Promise<void>;
  onUpdate密码?: (id: string, data: { has密码: boolean; password?: string }) => Promise<void>;
  onViewQrCode?: (reverse分享: Reverse分享) => void;
  refreshTrigger?: number;
  onSuccess?: () => void;
}

export function Reverse分享DetailsModal({
  reverse分享,
  isOpen,
  on关闭,
  onUpdateReverse分享,
  on创建Alias,
  on复制Link,
  onToggleActive,
  onUpdate密码,
  onViewQrCode,
  onSuccess,
}: Reverse分享DetailsModalProps) {
  const t = useTranslations();
  const [pendingChanges, setPendingChanges] = useState<Record<string, any>>({});
  const [is下载ing, setIs下载ing] = useState(false);

  const {
    showAliasModal,
    setShowAliasModal,
    show密码Modal,
    setShow密码Modal,
    formatDate,
    formatFileSize,
    getDisplayValue,
    generateReverse分享Link,
  } = useReverse分享Details();

  useEffect(() => {
    setPendingChanges({});
  }, [reverse分享?.id, reverse分享?.has密码, reverse分享?.isActive, reverse分享?.alias?.alias]);

  const handleUpdateField = async (field: string, value: any) => {
    if (!reverse分享 || !onUpdateReverse分享) return;

    setPendingChanges((prev) => ({ ...prev, [field]: value }));

    try {
      await onUpdateReverse分享(reverse分享.id, { [field]: value });
      onSuccess?.();
    } catch (error) {
      console.error("Failed to update:", error);
      setPendingChanges((prev) => {
        const newState = { ...prev };
        delete newState[field];
        return newState;
      });
    }
  };

  const handle复制Link = () => {
    if (reverse分享 && on复制Link) {
      on复制Link(reverse分享);
    }
  };

  const handleOpenLink = () => {
    if (reverse分享?.alias?.alias) {
      const link = generateReverse分享Link(reverse分享.alias.alias);
      if (link) window.open(link, "_blank");
    }
  };

  const handleToggleActive = async () => {
    if (reverse分享 && onToggleActive) {
      await onToggleActive(reverse分享.id, !reverse分享.isActive);
      onSuccess?.();
    }
  };

  const handleModalSuccess = () => {
    setShowAliasModal(false);
    setShow密码Modal(false);
    onSuccess?.();
  };

  if (!reverse分享) return null;

  const reverse分享Link = generateReverse分享Link(reverse分享?.alias?.alias);

  return (
    <>
      <Dialog open={isOpen} onOpenChange={on关闭}>
        <DialogContent class名称="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{t("reverse分享s.modals.details.title")}</DialogTitle>
            <Dialog描述>{t("reverse分享s.modals.details.description")}</Dialog描述>
          </DialogHeader>

          <div class名称="py-4 space-y-6">
            {/* Estatísticas */}
            <Reverse分享Stats
              filesCount={reverse分享.files?.length || 0}
              maxFiles={reverse分享.maxFiles}
              isActive={reverse分享.isActive}
            />

            <div class名称="grid grid-cols-2 gap-4">
              {/* Informações Básicas */}
              <div class名称="space-y-3">
                <h3 class名称="text-base font-medium text-foreground border-b pb-2">
                  {t("reverse分享s.modals.details.basicInfo")}
                </h3>

                <编辑ableField
                  label={t("reverse分享s.form.name.label")}
                  value={getDisplayValue(reverse分享, "name", pendingChanges)}
                  on保存={(value) => handleUpdateField("name", value)}
                  placeholder={t("reverse分享s.card.untitled")}
                  disabled={!onUpdateReverse分享}
                />

                <编辑ableField
                  label={t("reverse分享s.labels.description")}
                  value={getDisplayValue(reverse分享, "description", pendingChanges)}
                  on保存={(value) => handleUpdateField("description", value)}
                  placeholder={t("reverse分享s.card.no描述")}
                  disabled={!onUpdateReverse分享}
                />

                <编辑ableField
                  label={t("reverse分享s.labels.pageLayout")}
                  value={getDisplayValue(reverse分享, "pageLayout", pendingChanges)}
                  on保存={(value) => handleUpdateField("pageLayout", value)}
                  type="select"
                  options={[
                    { value: "DEFAULT", label: t("reverse分享s.labels.layoutOptions.default") },
                    { value: "WETRANSFER", label: t("reverse分享s.labels.layoutOptions.wetransfer") },
                  ]}
                  disabled={!onUpdateReverse分享}
                  renderValue={(value) => (
                    <Badge variant="secondary" class名称="bg-purple-500/20 text-purple-700 border-purple-200">
                      {value === "WETRANSFER"
                        ? t("reverse分享s.labels.layoutOptions.wetransfer")
                        : t("reverse分享s.labels.layoutOptions.default")}
                    </Badge>
                  )}
                />
              </div>

              {/* QR Code */}
              {reverse分享Link && (
                <div class名称="space-y-3">
                  <div class名称="flex items-center gap-2 border-b pb-2">
                    <h3
                      class名称="text-base font-medium text-foreground cursor-pointer"
                      onClick={() => onViewQrCode && onViewQrCode(reverse分享)}
                    >
                      {t("qrCodeModal.title")}
                    </h3>
                    <Button
                      size="icon"
                      variant="ghost"
                      class名称="h-5 w-5 text-muted-foreground hover:text-foreground"
                      onClick={() => {
                        const svg = document.getElementById("reverse-share-details-qr-code");
                        if (!svg) return;

                        setIs下载ing(true);
                        const canvas = document.createElement("canvas");
                        const ctx = canvas.getContext("2d");
                        const padding = 20;
                        canvas.width = 200 + padding * 2;
                        canvas.height = 200 + padding * 2;

                        if (ctx) {
                          ctx.fillStyle = "#FFFFFF";
                          ctx.fillRect(0, 0, canvas.width, canvas.height);

                          const svgData = new XMLSerializer().serializeToString(svg);
                          const img = new Image();

                          img.onload = () => {
                            ctx.drawImage(img, padding, padding, 200, 200);
                            const link = document.createElement("a");
                            link.download = `${reverse分享?.name?.replace(/[^a-z0-9]/gi, "-").toLowerCase() || "reverse-share"}-qr-code.png`;
                            link.href = canvas.toDataURL("image/png");
                            link.click();
                            setIs下载ing(false);
                          };

                          img.src = `data:image/svg+xml;base64,${btoa(svgData)}`;
                        } else {
                          setIs下载ing(false);
                        }
                      }}
                      disabled={is下载ing}
                      title={t("qrCodeModal.download")}
                    >
                      <Icon下载 class名称="h-3 w-3" />
                    </Button>
                  </div>
                  <div class名称="flex flex-col items-start justify-start">
                    <div
                      class名称="p-2 bg-white rounded-lg cursor-pointer hover:opacity-80 transition-opacity duration-300"
                      onClick={() => onViewQrCode && onViewQrCode(reverse分享)}
                      title={t("reverse分享s.actions.viewQrCode")}
                    >
                      <QRCode
                        id="reverse-share-details-qr-code"
                        value={reverse分享Link}
                        size={100}
                        level="H"
                        fgColor="#000000"
                        bgColor="#FFFFFF"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Link de Compartilhamento */}
            <div class名称="space-y-3">
              <div class名称="flex items-center gap-2 border-b pb-2">
                <h3 class名称="text-base font-medium text-foreground">
                  {t("reverse分享s.modals.details.linkSection")}
                </h3>
                {on创建Alias && (
                  <Button
                    size="icon"
                    variant="ghost"
                    class名称="h-5 w-5 text-muted-foreground hover:text-foreground"
                    onClick={() => setShowAliasModal(true)}
                    title={
                      reverse分享Link
                        ? t("reverse分享s.modals.details.editAlias")
                        : t("reverse分享s.modals.details.createAlias")
                    }
                  >
                    <Icon编辑 class名称="h-3 w-3" />
                  </Button>
                )}
              </div>

              {reverse分享Link ? (
                <div class名称="flex gap-2">
                  <Input value={reverse分享Link} readOnly class名称="flex-1 bg-muted/30 text-sm h-8" />
                  <Button
                    variant="outline"
                    size="icon"
                    class名称="h-8 w-8"
                    onClick={handle复制Link}
                    title={t("reverse分享s.modals.details.copyLink")}
                  >
                    <Icon复制 class名称="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    class名称="h-8 w-8"
                    onClick={handleOpenLink}
                    title={t("reverse分享s.modals.details.openLink")}
                  >
                    <IconLink class名称="h-3.5 w-3.5" />
                  </Button>
                </div>
              ) : (
                <div class名称="flex items-center justify-between p-2 bg-muted/20 rounded-lg">
                  <p class名称="text-sm text-muted-foreground">{t("reverse分享s.labels.noLink创建d")}</p>
                </div>
              )}
            </div>

            {/* Configurações e Limites */}
            <div class名称="grid grid-cols-2 gap-4">
              <div class名称="space-y-3">
                <h3 class名称="text-base font-medium text-foreground border-b pb-2">
                  {t("reverse分享s.labels.limits")}
                </h3>

                <编辑ableField
                  label={t("reverse分享s.labels.maxFiles")}
                  value={getDisplayValue(reverse分享, "maxFiles", pendingChanges)}
                  on保存={(value) => handleUpdateField("maxFiles", value)}
                  type="number"
                  disabled={!onUpdateReverse分享}
                  checkboxLabel={t("reverse分享s.labels.noFilesLimit")}
                  checkboxCondition={(value) => !value || value === 0}
                  onCheckboxChange={(checked, setValue) => {
                    if (checked) setValue("0");
                  }}
                  renderValue={(value) => value || t("reverse分享s.labels.noLimit")}
                />

                <编辑ableField
                  label={t("reverse分享s.labels.maxFileSize")}
                  value={getDisplayValue(reverse分享, "maxFileSize", pendingChanges)}
                  on保存={(value) => handleUpdateField("maxFileSize", value)}
                  disabled={!onUpdateReverse分享}
                  checkboxLabel={t("reverse分享s.labels.noSizeLimit")}
                  checkboxCondition={(value) => !value || value === 0}
                  onCheckboxChange={(checked, setValue) => {
                    if (checked) setValue("0");
                  }}
                  renderValue={(value) => formatFileSize(value)}
                  custom编辑or={(props) => <FileSizeInput {...props} />}
                />

                <编辑ableField
                  label={t("reverse分享s.labels.allowedTypes")}
                  value={getDisplayValue(reverse分享, "allowedFileTypes", pendingChanges)}
                  on保存={(value) => handleUpdateField("allowedFileTypes", value)}
                  disabled={!onUpdateReverse分享}
                  checkboxLabel={t("reverse分享s.labels.allFileTypes")}
                  checkboxCondition={(value) => !value || value.trim() === ""}
                  onCheckboxChange={(checked, setValue) => {
                    if (checked) setValue("");
                  }}
                  renderValue={(value) => value || t("reverse分享s.modals.details.allTypes")}
                  custom编辑or={(props) => (
                    <FileTypesTagsInput
                      value={props.value ? props.value.split(",").filter(Boolean) : []}
                      onChange={(tags) => props.onChange(tags.join(","))}
                      placeholder="jpg png pdf docx"
                      class名称="h-7 text-sm"
                    />
                  )}
                />
              </div>

              <div class名称="space-y-3">
                <h3 class名称="text-base font-medium text-foreground border-b pb-2">
                  {t("reverse分享s.modals.details.securityAnd状态")}
                </h3>

                <div>
                  <div class名称="flex items-center gap-2 mb-1">
                    <div class名称="text-xs font-medium text-muted-foreground">
                      {t("reverse分享s.modals.details.protection")}
                    </div>
                    {onUpdate密码 && (
                      <Button
                        size="icon"
                        variant="ghost"
                        class名称="h-4 w-4 text-muted-foreground hover:text-foreground"
                        onClick={() => setShow密码Modal(true)}
                        title={t("reverse分享s.modals.details.edit密码")}
                      >
                        <Icon编辑 class名称="h-2.5 w-2.5" />
                      </Button>
                    )}
                  </div>
                  <div class名称="mt-1">
                    {reverse分享.has密码 ? (
                      <Badge variant="secondary" class名称="bg-yellow-500/20 text-yellow-700 border-yellow-200">
                        <IconLock class名称="h-3 w-3 mr-1" />
                        {t("reverse分享s.modals.details.protectedBy密码")}
                      </Badge>
                    ) : (
                      <Badge variant="secondary" class名称="bg-green-500/20 text-green-700 border-green-200">
                        <IconLockOpen class名称="h-3 w-3 mr-1" />
                        {t("reverse分享s.modals.details.publicAccess")}
                      </Badge>
                    )}
                  </div>
                </div>

                <div>
                  <div class名称="text-xs font-medium text-muted-foreground">
                    {t("reverse分享s.modals.details.status")}
                  </div>
                  <div class名称="flex items-center gap-2 mt-1">
                    {reverse分享.isActive ? (
                      <Badge variant="secondary" class名称="bg-green-500/20 text-green-700 border-green-200">
                        <IconToggleRight class名称="h-3 w-3 mr-1" />
                        {t("reverse分享s.status.active")}
                      </Badge>
                    ) : (
                      <Badge variant="secondary" class名称="bg-red-500/20 text-red-700 border-red-200">
                        <IconToggleLeft class名称="h-3 w-3 mr-1" />
                        {t("reverse分享s.status.inactive")}
                      </Badge>
                    )}
                    {onToggleActive && (
                      <Button size="sm" variant="outline" onClick={handleToggleActive} class名称="h-6 text-xs">
                        {reverse分享.isActive
                          ? t("reverse分享s.modals.details.deactivate")
                          : t("reverse分享s.modals.details.activate")}
                      </Button>
                    )}
                  </div>
                </div>

                <编辑ableField
                  label={t("reverse分享s.modals.details.expiration")}
                  value={getDisplayValue(reverse分享, "expiration", pendingChanges)}
                  on保存={(value) => handleUpdateField("expiration", value)}
                  type="datetime-local"
                  disabled={!onUpdateReverse分享}
                  renderValue={(value) => (value ? formatDate(value) : t("shareDetails.never"))}
                />
              </div>
            </div>

            {/* Datas */}
            <div class名称="space-y-3">
              <h3 class名称="text-base font-medium text-foreground border-b pb-2">
                {t("reverse分享s.modals.details.dates")}
              </h3>
              <div class名称="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div class名称="text-xs font-medium text-muted-foreground">
                    {t("reverse分享s.modals.details.createdAt")}
                  </div>
                  <div>{formatDate(reverse分享.createdAt)}</div>
                </div>
                <div>
                  <div class名称="text-xs font-medium text-muted-foreground">
                    {t("reverse分享s.modals.details.updatedAt")}
                  </div>
                  <div>{formatDate(reverse分享.updatedAt)}</div>
                </div>
              </div>
            </div>

            {/* Arquivos Recebidos */}
            <ReceivedFilesSection files={reverse分享.files || []} onFile删除d={onSuccess} />
          </div>

          <DialogFooter>
            <Button onClick={on关闭}>{t("common.close")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {showAliasModal && on创建Alias && (
        <GenerateAliasModal
          reverse分享={reverse分享}
          isOpen={showAliasModal}
          on关闭={() => setShowAliasModal(false)}
          on创建Alias={on创建Alias}
          on复制Link={on复制Link || (() => {})}
        />
      )}

      {show密码Modal && onUpdate密码 && (
        <编辑密码Modal
          reverse分享={reverse分享}
          isOpen={show密码Modal}
          on关闭={() => setShow密码Modal(false)}
          onUpdate密码={async (id: string, data: { has密码: boolean; password?: string }) => {
            await onUpdate密码(id, data);
            handleModalSuccess();
          }}
        />
      )}
    </>
  );
}
