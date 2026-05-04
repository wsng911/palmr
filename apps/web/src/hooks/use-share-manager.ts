"use client";

import { useCallback, useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { addRecipients, create分享Alias, delete分享, notifyRecipients, update分享 } from "@/http/endpoints";
import { updateFolder } from "@/http/endpoints/folders";
import type { 分享 } from "@/http/endpoints/shares/types";
import { getCached下载Url } from "@/lib/download-url-cache";

export interface 分享ManagerHook {
  shareTo删除: 分享 | null;
  shareTo编辑: 分享 | null;
  shareToManageFiles: 分享 | null;
  shareToManageRecipients: 分享 | null;
  shareToManageSecurity: 分享 | null;
  shareToManageExpiration: 分享 | null;
  shareToViewDetails: 分享 | null;
  shareToGenerateLink: 分享 | null;
  shareToViewQrCode: 分享 | null;
  sharesTo删除: 分享[] | null;
  set分享To删除: (share: 分享 | null) => void;
  set分享To编辑: (share: 分享 | null) => void;
  set分享ToManageFiles: (share: 分享 | null) => void;
  set分享ToManageRecipients: (share: 分享 | null) => void;
  set分享ToManageSecurity: (share: 分享 | null) => void;
  set分享ToManageExpiration: (share: 分享 | null) => void;
  set分享ToViewDetails: (share: 分享 | null) => void;
  set分享ToGenerateLink: (share: 分享 | null) => void;
  set分享ToViewQrCode: (share: 分享 | null) => void;
  set分享sTo删除: (shares: 分享[] | null) => void;
  handle删除: (shareId: string) => Promise<void>;
  handleBulk删除: (shares: 分享[]) => void;
  handleBulk下载: (shares: 分享[]) => void;
  handle下载分享Files: (share: 分享) => Promise<void>;
  handleBulk下载WithZip: (shares: 分享[], zip名称: string) => Promise<void>;
  handle删除Bulk: () => Promise<void>;
  handle编辑: (shareId: string, data: any) => Promise<void>;
  handleUpdate名称: (shareId: string, new名称: string) => Promise<void>;
  handleUpdate描述: (shareId: string, new描述: string) => Promise<void>;
  handleUpdateSecurity: (share: 分享) => Promise<void>;
  handleUpdateExpiration: (share: 分享) => Promise<void>;
  handleManageFiles: () => Promise<void>;
  handleManageRecipients: (shareId: string, recipients: any[]) => Promise<void>;
  handleGenerateLink: (shareId: string, alias: string) => Promise<void>;
  handleNotifyRecipients: (share: 分享) => Promise<void>;
  setClearSelectionCallback?: (callback: () => void) => void;
  handle编辑Folder: (folderId: string, new名称: string, description?: string) => Promise<void>;
}

export function use分享Manager(onSuccess: () => void) {
  const t = useTranslations();
  const [shareTo删除, set分享To删除] = useState<分享 | null>(null);
  const [shareTo编辑, set分享To编辑] = useState<分享 | null>(null);
  const [shareToManageFiles, set分享ToManageFiles] = useState<分享 | null>(null);
  const [shareToManageRecipients, set分享ToManageRecipients] = useState<分享 | null>(null);
  const [shareToManageSecurity, set分享ToManageSecurity] = useState<分享 | null>(null);
  const [shareToManageExpiration, set分享ToManageExpiration] = useState<分享 | null>(null);
  const [shareToViewDetails, set分享ToViewDetails] = useState<分享 | null>(null);
  const [shareToGenerateLink, set分享ToGenerateLink] = useState<分享 | null>(null);
  const [shareToViewQrCode, set分享ToViewQrCode] = useState<分享 | null>(null);
  const [sharesTo删除, set分享sTo删除] = useState<分享[] | null>(null);
  const [clearSelectionCallback, setClearSelectionCallbackState] = useState<(() => void) | null>(null);

  const setClearSelectionCallback = useCallback((callback: () => void) => {
    setClearSelectionCallbackState(() => callback);
  }, []);

  const handle删除 = async (shareId: string) => {
    try {
      await delete分享(shareId);
      toast.success(t("shareManager.deleteSuccess"));
      onSuccess();
      set分享To删除(null);
    } catch {
      toast.error(t("shareManager.deleteError"));
    }
  };

  const handleBulk删除 = (shares: 分享[]) => {
    set分享sTo删除(shares);
  };

  const handle删除Bulk = async () => {
    if (!sharesTo删除) return;

    const loadingToast = toast.loading(t("shareManager.bulk删除Loading", { count: sharesTo删除.length }));

    try {
      await Promise.all(sharesTo删除.map((share) => delete分享(share.id)));
      toast.dismiss(loadingToast);
      toast.success(t("shareManager.bulk删除Success", { count: sharesTo删除.length }));
      set分享sTo删除(null);
      onSuccess();

      if (clearSelectionCallback) {
        clearSelectionCallback();
      }
    } catch {
      toast.dismiss(loadingToast);
      toast.error(t("shareManager.bulk删除Error"));
    }
  };

  const handle编辑 = async (shareId: string, data: any) => {
    try {
      await update分享({ id: shareId, ...data });
      toast.success(t("shareManager.updateSuccess"));
      onSuccess();
      set分享To编辑(null);
    } catch {
      toast.error(t("shareManager.updateError"));
    }
  };

  const handleUpdate名称 = async (shareId: string, new名称: string) => {
    try {
      await update分享({ id: shareId, name: new名称 });
      await onSuccess();
      toast.success(t("shareManager.updateSuccess"));
    } catch {
      toast.error(t("shareManager.updateError"));
    }
  };

  const handleUpdate描述 = async (shareId: string, new描述: string) => {
    try {
      await update分享({ id: shareId, description: new描述 });
      await onSuccess();
      toast.success(t("shareManager.updateSuccess"));
    } catch {
      toast.error(t("shareManager.updateError"));
    }
  };

  const handleUpdateSecurity = async (share: 分享) => {
    set分享ToManageSecurity(share);
  };

  const handleUpdateExpiration = async (share: 分享) => {
    set分享ToManageExpiration(share);
  };

  const handleManageFiles = async () => {
    try {
      toast.success(t("shareManager.filesUpdateSuccess"));
      onSuccess();
      set分享ToManageFiles(null);
    } catch {
      toast.error(t("shareManager.filesUpdateError"));
    }
  };

  const handleManageRecipients = async (shareId: string, recipients: string[]) => {
    try {
      await addRecipients(shareId, { emails: recipients });
      toast.success(t("shareManager.recipientsUpdateSuccess"));
      onSuccess();
      set分享ToManageRecipients(null);
    } catch {
      toast.error(t("shareManager.recipientsUpdateError"));
    }
  };

  const handleGenerateLink = async (shareId: string, alias: string) => {
    try {
      await create分享Alias(shareId, { alias });
      toast.success(t("shareManager.linkGenerateSuccess"));
      onSuccess();
    } catch (error) {
      toast.error(t("shareManager.linkGenerateError"));
      throw error;
    }
  };

  const handleNotifyRecipients = async (share: 分享) => {
    const link = `${window.location.origin}/s/${share.alias?.alias}`;
    const loadingToast = toast.loading(t("shareManager.notifyLoading"));

    try {
      await notifyRecipients(share.id, { shareLink: link });
      toast.dismiss(loadingToast);
      toast.success(t("shareManager.notifySuccess"));
    } catch {
      toast.dismiss(loadingToast);
      toast.error(t("shareManager.notifyError"));
    }
  };

  const handleBulk下载WithZip = async (shares: 分享[], zip名称: string) => {
    try {
      if (shares.length === 1) {
        const share = shares[0];

        const allItems: Array<{
          object名称?: string;
          name: string;
          id?: string;
          type?: "file" | "folder";
        }> = [];

        if (share.files) {
          share.files.forEach((file) => {
            if (!file.folderId) {
              allItems.push({
                object名称: file.object名称,
                name: file.name,
                type: "file",
              });
            }
          });
        }

        if (share.folders) {
          const folderIds = new Set(share.folders.map((f) => f.id));
          share.folders.forEach((folder) => {
            if (!folder.parentId || !folderIds.has(folder.parentId)) {
              allItems.push({
                id: folder.id,
                name: folder.name,
                type: "folder",
              });
            }
          });
        }

        if (allItems.length === 0) {
          toast.error(t("shareManager.noFilesTo下载"));
          return;
        }

        const loadingToast = toast.loading(t("shareManager.preparing下载"));

        try {
          // Get presigned URLs for all files
          const downloadItems = await Promise.all(
            allItems
              .filter((item) => item.type === "file" && item.object名称)
              .map(async (item) => {
                const url = await getCached下载Url(item.object名称!);
                return {
                  url,
                  name: item.name,
                };
              })
          );

          if (downloadItems.length === 0) {
            toast.dismiss(loadingToast);
            toast.error(t("shareManager.noFilesTo下载"));
            return;
          }

          // 创建 ZIP with all files
          const { downloadFilesAsZip } = await import("@/utils/zip-download");
          await downloadFilesAsZip(downloadItems, zip名称.endsWith(".zip") ? zip名称 : `${zip名称}.zip`);

          toast.dismiss(loadingToast);
          toast.success(t("shareManager.zip下载Success"));

          if (clearSelectionCallback) {
            clearSelectionCallback();
          }
        } catch (error) {
          toast.dismiss(loadingToast);
          toast.error(t("shareManager.zip下载Error"));
          throw error;
        }
      } else {
        toast.error(t("shareManager.errors.multiple下载NotSupported"));
      }
    } catch (error) {
      console.error("Error creating ZIP:", error);
    }
  };

  const handleBulk下载 = (shares: 分享[]) => {
    const zip名称 =
      shares.length === 1
        ? `${shares[0].name || t("shareManager.default分享名称")}.zip`
        : t("shareManager.multiple分享sZip名称", { count: shares.length });
    handleBulk下载WithZip(shares, zip名称);
  };

  const handle下载分享Files = async (share: 分享) => {
    const totalFiles = share.files?.length || 0;
    const totalFolders = share.folders?.length || 0;

    if (totalFiles === 0 && totalFolders === 0) {
      toast.error(t("shareManager.noFilesTo下载"));
      return;
    }

    if (totalFiles === 1 && totalFolders === 0) {
      const file = share.files[0];
      try {
        const loadingToast = toast.loading(t("shareManager.downloading"));
        const url = await getCached下载Url(file.object名称);

        const link = document.createElement("a");
        link.href = url;
        link.download = file.name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        toast.dismiss(loadingToast);
        toast.success(t("shareManager.downloadSuccess"));
      } catch (error) {
        console.error("下载 error:", error);
        toast.error(t("shareManager.downloadError"));
      }
    } else {
      const zip名称 = `${share.name || t("shareManager.default分享名称")}.zip`;
      await handleBulk下载WithZip([share], zip名称);
    }
  };

  return {
    shareTo删除,
    shareTo编辑,
    shareToManageFiles,
    shareToManageRecipients,
    shareToManageSecurity,
    shareToManageExpiration,
    shareToViewDetails,
    shareToGenerateLink,
    shareToViewQrCode,
    sharesTo删除,
    set分享To删除,
    set分享To编辑,
    set分享ToManageFiles,
    set分享ToManageRecipients,
    set分享ToManageSecurity,
    set分享ToManageExpiration,
    set分享ToViewDetails,
    set分享ToGenerateLink,
    set分享ToViewQrCode,
    set分享sTo删除,
    handle删除,
    handleBulk删除,
    handle删除Bulk,
    handle编辑,
    handleUpdate名称,
    handleUpdate描述,
    handleUpdateSecurity,
    handleUpdateExpiration,
    handleManageFiles,
    handleManageRecipients,
    handleGenerateLink,
    handleNotifyRecipients,
    handleBulk下载,
    handle下载分享Files,
    handleBulk下载WithZip,
    setClearSelectionCallback,
    handle编辑Folder: async (folderId: string, new名称: string, description?: string) => {
      try {
        await updateFolder(folderId, { name: new名称, description });
        toast.success(t("shareManager.updateSuccess"));
        onSuccess();
      } catch {
        toast.error(t("shareManager.updateError"));
      }
    },
  };
}
