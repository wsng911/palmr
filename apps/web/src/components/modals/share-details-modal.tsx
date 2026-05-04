"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  IconCheck,
  Icon复制,
  Icon下载,
  Icon编辑,
  IconExternalLink,
  IconLock,
  IconLockOpen,
  IconMail,
  IconX,
} from "@tabler/icons-react";
import { format } from "date-fns";
import { useTranslations } from "next-intl";
import QRCode from "react-qr-code";
import { toast } from "sonner";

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
import { Loader } from "@/components/ui/loader";
import { get分享 } from "@/http/endpoints";
import { getFileIcon } from "@/utils/file-icons";
import { Generate分享LinkModal } from "./generate-share-link-modal";
import { QrCodeModal } from "./qr-code-modal";
import { 分享ExpirationModal } from "./share-expiration-modal";
import { 分享SecurityModal } from "./share-security-modal";

interface 分享DetailsModalProps {
  shareId: string | null;
  on关闭: () => void;
  onUpdate名称?: (shareId: string, new名称: string) => Promise<void>;
  onUpdate描述?: (shareId: string, new描述: string) => Promise<void>;
  onGenerateLink?: (shareId: string, alias: string) => Promise<void>;
  onManageFiles?: (share: any) => void;
  onUpdateSecurity?: (shareId: string) => Promise<void>;
  onUpdateExpiration?: (shareId: string) => Promise<void>;
  refreshTrigger?: number;
  onSuccess?: () => void;
}

interface 分享File {
  id: string;
  name: string;
  description: string | null;
  extension: string;
  size: number;
  object名称: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

interface 分享Recipient {
  id: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export function 分享DetailsModal({
  shareId,
  on关闭,
  onUpdate名称,
  onUpdate描述,
  onGenerateLink,
  onManageFiles,
  onUpdateSecurity,
  onUpdateExpiration,
  refreshTrigger,
  onSuccess,
}: 分享DetailsModalProps) {
  const t = useTranslations();
  const [share, set分享] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [editingField, set编辑ingField] = useState<{ field: "name" | "description" } | null>(null);
  const [editValue, set编辑Value] = useState("");
  const [pendingChanges, setPendingChanges] = useState<{ name?: string; description?: string }>({});
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [showSecurityModal, setShowSecurityModal] = useState(false);
  const [showExpirationModal, setShowExpirationModal] = useState(false);
  const [showQrCodeModal, setShowQrCodeModal] = useState(false);
  const [is下载ing, setIs下载ing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const load分享Details = useCallback(async () => {
    if (!shareId) return;
    setIsLoading(true);
    try {
      const response = await get分享(shareId);
      set分享(response.data.share);
    } catch {
      toast.error(t("shareDetails.loadError"));
    } finally {
      setIsLoading(false);
    }
  }, [shareId, t]);

  useEffect(() => {
    if (shareId) {
      load分享Details();
    }
  }, [shareId, load分享Details]);

  useEffect(() => {
    if (editingField && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editingField]);

  useEffect(() => {
    setPendingChanges({});
  }, [share]);

  useEffect(() => {
    if (refreshTrigger) {
      load分享Details();
    }
  }, [refreshTrigger, load分享Details]);

  const formatDate = (dateString: string | null) => {
    if (!dateString) return t("shareDetails.notAvailable");
    try {
      return format(new Date(dateString), "MM/dd/yyyy HH:mm");
    } catch {
      return t("shareDetails.invalidDate");
    }
  };

  const start编辑 = (field: "name" | "description", currentValue: string) => {
    set编辑ingField({ field });
    set编辑Value(currentValue || "");
  };

  const save编辑 = async () => {
    if (!editingField || !shareId) return;

    const { field } = editingField;

    setPendingChanges((prev) => ({
      ...prev,
      [field]: editValue,
    }));

    try {
      if (field === "name" && onUpdate名称) {
        await onUpdate名称(shareId, editValue);
      } else if (field === "description" && onUpdate描述) {
        await onUpdate描述(shareId, editValue);
      }

      await load分享Details();
      if (onSuccess) {
        onSuccess();
      }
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

  const getDisplayValue = (field: "name" | "description") => {
    const pendingChange = pendingChanges[field];
    if (pendingChange !== undefined) {
      return pendingChange;
    }
    return field === "name" ? share?.name : share?.description;
  };

  const handle复制Link = () => {
    if (share?.alias?.alias) {
      const link = `${window.location.origin}/s/${share.alias.alias}`;
      navigator.clipboard.writeText(link);
      toast.success(t("shareDetails.linkCopied"));
    }
  };

  const handleOpenLink = () => {
    if (share?.alias?.alias) {
      const link = `${window.location.origin}/s/${share.alias.alias}`;
      window.open(link, "_blank");
    }
  };

  const downloadQRCode = () => {
    setIs下载ing(true);

    const svg = document.getElementById("share-details-qr-code");
    if (!svg) {
      setIs下载ing(false);
      return;
    }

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
        link.download = `${share?.name?.replace(/[^a-z0-9]/gi, "-").toLowerCase() || "share"}-qr-code.png`;
        link.href = canvas.toDataURL("image/png");
        link.click();

        setIs下载ing(false);
      };

      img.src = `data:image/svg+xml;base64,${btoa(svgData)}`;
    } else {
      setIs下载ing(false);
    }
  };

  const handleLinkGenerated = async () => {
    setShowLinkModal(false);
    await load分享Details();
    if (onSuccess) {
      onSuccess();
    }
  };

  const handleSecurityUpdated = async () => {
    setShowSecurityModal(false);
    await load分享Details();
    if (onSuccess) {
      onSuccess();
    }
  };

  const handleExpirationUpdated = async () => {
    setShowExpirationModal(false);
    await load分享Details();
    if (onSuccess) {
      onSuccess();
    }
  };

  if (!share) return null;

  const shareLink = share?.alias?.alias ? `${window.location.origin}/s/${share.alias.alias}` : null;
  const is编辑ing名称 = editingField?.field === "name";
  const is编辑ing描述 = editingField?.field === "description";
  const display名称 = getDisplayValue("name");
  const display描述 = getDisplayValue("description");

  return (
    <>
      <Dialog open={!!shareId} onOpenChange={() => on关闭()}>
        <DialogContent class名称="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>{t("shareDetails.title")}</DialogTitle>
            <Dialog描述>{t("shareDetails.subtitle")}</Dialog描述>
          </DialogHeader>
          <div class名称="py-4">
            {isLoading ? (
              <div class名称="flex justify-center py-8">
                <Loader size="lg" />
              </div>
            ) : (
              <div class名称="space-y-4">
                <div class名称="grid grid-cols-3 gap-3">
                  <div class名称="text-center p-2 bg-muted/30 rounded-lg">
                    <p class名称="text-lg font-semibold text-green-600">{share.views || 0}</p>
                    <p class名称="text-xs text-muted-foreground">{t("shareDetails.views")}</p>
                  </div>
                  <div class名称="text-center p-2 bg-muted/30 rounded-lg">
                    <p class名称="text-lg font-semibold text-green-600">{share.files?.length || 0}</p>
                    <p class名称="text-xs text-muted-foreground">{t("shareDetails.files")}</p>
                  </div>
                  <div class名称="text-center p-2 bg-muted/30 rounded-lg">
                    <p class名称="text-lg font-semibold text-green-600">{share.recipients?.length || 0}</p>
                    <p class名称="text-xs text-muted-foreground">{t("shareDetails.recipients")}</p>
                  </div>
                </div>

                <div class名称="grid grid-cols-2 gap-4">
                  {/* Basic Information */}
                  <div class名称="space-y-3">
                    <div class名称="flex items-center gap-2 border-b pb-2">
                      <h3 class名称="text-base font-medium text-foreground">{t("shareDetails.basicInfo")}</h3>
                    </div>

                    <div>
                      <div class名称="flex items-center gap-2 mb-1">
                        <label class名称="text-sm font-medium text-muted-foreground">{t("shareDetails.name")}</label>
                        {onUpdate名称 && !is编辑ing名称 && (
                          <Button
                            size="icon"
                            variant="ghost"
                            class名称="h-5 w-5 text-muted-foreground hover:text-foreground"
                            onClick={() => start编辑("name", display名称 || "")}
                          >
                            <Icon编辑 class名称="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                      {is编辑ing名称 ? (
                        <div class名称="flex items-center gap-2">
                          <Input
                            ref={inputRef}
                            value={editValue}
                            onChange={(e) => set编辑Value(e.target.value)}
                            onKeyDown={handleKeyDown}
                            class名称="h-8 flex-1 text-sm"
                            onClick={(e) => e.stopPropagation()}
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
                        <span class名称="text-sm font-medium block">{display名称 || t("shareDetails.untitled")}</span>
                      )}
                    </div>

                    <div>
                      <div class名称="flex items-center gap-2 mb-1">
                        <label class名称="text-sm font-medium text-muted-foreground">
                          {t("shareDetails.description")}
                        </label>
                        {onUpdate描述 && !is编辑ing描述 && (
                          <Button
                            size="icon"
                            variant="ghost"
                            class名称="h-5 w-5 text-muted-foreground hover:text-foreground"
                            onClick={() => start编辑("description", display描述 || "")}
                          >
                            <Icon编辑 class名称="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                      {is编辑ing描述 ? (
                        <div class名称="flex items-center gap-2">
                          <Input
                            ref={inputRef}
                            value={editValue}
                            onChange={(e) => set编辑Value(e.target.value)}
                            onKeyDown={handleKeyDown}
                            class名称="h-8 flex-1 text-sm"
                            placeholder={t("shareDetails.no描述")}
                            onClick={(e) => e.stopPropagation()}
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
                        <span class名称="text-sm block">{display描述 || t("shareDetails.no描述")}</span>
                      )}
                    </div>
                  </div>

                  {/* QR Code */}
                  {shareLink && (
                    <div class名称="space-y-3">
                      <div class名称="flex items-center gap-2 border-b pb-2">
                        <h3
                          class名称="text-base font-medium text-foreground cursor-pointer"
                          onClick={() => setShowQrCodeModal(true)}
                        >
                          {t("shareDetails.qrCode", { defaultValue: "QR Code" })}
                        </h3>
                        <Button
                          size="icon"
                          variant="ghost"
                          class名称="h-5 w-5 text-muted-foreground hover:text-foreground"
                          onClick={downloadQRCode}
                          disabled={is下载ing}
                          title={t("shareDetails.downloadQrCode")}
                        >
                          <Icon下载 class名称="h-3 w-3" />
                        </Button>
                      </div>
                      <div class名称="flex flex-col items-start justify-start ">
                        <div
                          class名称="p-2 bg-white rounded-lg cursor-pointer hover:opacity-80 transition-opacity duration-300"
                          onClick={() => setShowQrCodeModal(true)}
                          title={t("shareDetails.clickToEnlargeQrCode", { defaultValue: "Click to enlarge QR Code" })}
                        >
                          <QRCode
                            id="share-details-qr-code"
                            value={shareLink}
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

                <div class名称="space-y-3">
                  <div class名称="flex items-center gap-2 border-b pb-2">
                    <h3 class名称="text-base font-medium text-foreground">{t("shareDetails.shareLink")}</h3>
                    {onGenerateLink && (
                      <Button
                        size="icon"
                        variant="ghost"
                        class名称="h-5 w-5 text-muted-foreground hover:text-foreground"
                        onClick={() => setShowLinkModal(true)}
                        title={shareLink ? t("shareDetails.editLink") : t("shareDetails.generateLink")}
                      >
                        <Icon编辑 class名称="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                  {shareLink ? (
                    <div class名称="flex gap-2">
                      <Input value={shareLink} readOnly class名称="flex-1 bg-muted/30 text-sm h-8" />
                      <Button
                        variant="outline"
                        size="icon"
                        class名称="h-8 w-8"
                        onClick={handle复制Link}
                        title={t("shareDetails.copyLink")}
                      >
                        <Icon复制 class名称="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        class名称="h-8 w-8"
                        onClick={handleOpenLink}
                        title={t("shareDetails.openLink")}
                      >
                        <IconExternalLink class名称="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  ) : (
                    <div class名称="flex items-center justify-between p-2 bg-muted/20 rounded-lg">
                      <p class名称="text-sm text-muted-foreground">{t("shareDetails.noLink")}</p>
                    </div>
                  )}
                </div>

                <div class名称="grid grid-cols-2 gap-4">
                  <div class名称="space-y-3">
                    <div class名称="flex items-center gap-2 border-b pb-2">
                      <h3 class名称="text-base font-medium text-foreground">{t("shareDetails.dates")}</h3>
                      {onUpdateExpiration && (
                        <Button
                          size="icon"
                          variant="ghost"
                          class名称="h-5 w-5 text-muted-foreground hover:text-foreground"
                          onClick={() => setShowExpirationModal(true)}
                          title={t("shareDetails.editExpiration")}
                        >
                          <Icon编辑 class名称="h-3 w-3" />
                        </Button>
                      )}
                    </div>
                    <div class名称="space-y-2">
                      <div>
                        <div class名称="text-xs font-medium text-muted-foreground">{t("shareDetails.created")}</div>
                        <div class名称="text-sm">{formatDate(share.createdAt)}</div>
                      </div>
                      <div>
                        <div class名称="text-xs font-medium text-muted-foreground">{t("shareDetails.expires")}</div>
                        <div class名称="text-sm">
                          {share.expiration ? formatDate(share.expiration) : t("shareDetails.never")}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class名称="space-y-3">
                    <div class名称="flex items-center gap-2 border-b pb-2">
                      <h3 class名称="text-base font-medium text-foreground">{t("shareDetails.security")}</h3>
                      {onUpdateSecurity && (
                        <Button
                          size="icon"
                          variant="ghost"
                          class名称="h-5 w-5 text-muted-foreground hover:text-foreground"
                          onClick={() => setShowSecurityModal(true)}
                          title={t("shareDetails.editSecurity")}
                        >
                          <Icon编辑 class名称="h-3 w-3" />
                        </Button>
                      )}
                    </div>
                    <div class名称="flex flex-col gap-2">
                      {share.security?.has密码 ? (
                        <Badge variant="secondary" class名称="bg-yellow-500/20 text-yellow-700 border-yellow-200 w-fit">
                          <IconLock class名称="h-3 w-3 mr-1" />
                          {t("shareDetails.passwordProtected")}
                        </Badge>
                      ) : (
                        <Badge variant="secondary" class名称="bg-green-500/20 text-green-700 border-green-200 w-fit">
                          <IconLockOpen class名称="h-3 w-3 mr-1" />
                          {t("shareDetails.publicAccess")}
                        </Badge>
                      )}
                      {share.security?.maxViews && (
                        <Badge variant="secondary" class名称="bg-blue-500/20 text-blue-700 border-blue-200 w-fit">
                          {t("shareDetails.maxViews")} {share.security.maxViews}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>

                {share.files && share.files.length > 0 && (
                  <div class名称="space-y-3">
                    <div class名称="flex items-center gap-2 border-b pb-2">
                      <h3 class名称="text-base font-medium text-foreground">{t("shareDetails.files")}</h3>
                      {onManageFiles && (
                        <Button
                          size="icon"
                          variant="ghost"
                          class名称="h-5 w-5 text-muted-foreground hover:text-foreground"
                          onClick={() => onManageFiles(share)}
                          title={t("sharesTable.actions.manageFiles")}
                        >
                          <Icon编辑 class名称="h-3 w-3" />
                        </Button>
                      )}
                    </div>
                    <div class名称="border rounded-lg bg-muted/10 p-2">
                      <div class名称="grid gap-1 max-h-32 overflow-y-auto">
                        {share.files.map((file: 分享File) => {
                          const { icon: FileIcon, color } = getFileIcon(file.name);
                          return (
                            <div
                              key={file.id}
                              class名称="flex items-center gap-2 p-2 bg-background rounded border mr-2"
                            >
                              <FileIcon class名称={`h-3.5 w-3.5 ${color} flex-shrink-0`} />
                              <div class名称="flex-1 min-w-0">
                                <div class名称="text-xs font-medium truncate max-w-[280px]" title={file.name}>
                                  {file.name}
                                </div>
                                {file.description && (
                                  <div
                                    class名称="text-xs text-muted-foreground truncate max-w-[280px]"
                                    title={file.description}
                                  >
                                    {file.description}
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {share.recipients && share.recipients.length > 0 && (
                  <div class名称="space-y-3">
                    <h3 class名称="text-base font-medium text-foreground border-b pb-2">
                      {t("shareDetails.recipients")}
                    </h3>
                    <div class名称="flex flex-wrap gap-1">
                      {share.recipients.map((recipient: 分享Recipient) => (
                        <Badge
                          key={recipient.id}
                          variant="secondary"
                          class名称="bg-blue-500/20 text-blue-700 border-blue-200 text-xs"
                        >
                          <IconMail class名称="h-3 w-3 mr-1" />
                          {recipient.email}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
          <DialogFooter>
            <Button onClick={on关闭}>{t("common.close")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {showLinkModal && shareId && (
        <Generate分享LinkModal
          shareId={shareId}
          share={share}
          on关闭={() => setShowLinkModal(false)}
          onSuccess={handleLinkGenerated}
          onGenerate={onGenerateLink || (() => Promise.resolve())}
        />
      )}
      {showSecurityModal && shareId && onUpdateSecurity && (
        <分享SecurityModal
          shareId={shareId}
          share={share}
          on关闭={() => setShowSecurityModal(false)}
          onSuccess={handleSecurityUpdated}
        />
      )}
      {showExpirationModal && shareId && onUpdateExpiration && (
        <分享ExpirationModal
          shareId={shareId}
          share={share}
          on关闭={() => setShowExpirationModal(false)}
          onSuccess={handleExpirationUpdated}
        />
      )}
      {showQrCodeModal && shareLink && (
        <QrCodeModal
          isOpen={showQrCodeModal}
          on关闭={() => setShowQrCodeModal(false)}
          shareLink={shareLink}
          share名称={share?.name || "分享"}
        />
      )}
    </>
  );
}
