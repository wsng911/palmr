"use client";

import { useState } from "react";
import { Icon下载, IconEye, IconTrash } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { deleteReverse分享File, downloadReverse分享File } from "@/http/endpoints/reverse-shares";
import type { Reverse分享File } from "@/http/endpoints/reverse-shares/types";
import { getFileIcon } from "@/utils/file-icons";
import { Reverse分享FilePreviewModal } from "./reverse-share-file-preview-modal";

interface ReceivedFilesSectionProps {
  files: Reverse分享File[];
  onFile删除d?: () => void;
}

export function ReceivedFilesSection({ files, onFile删除d }: ReceivedFilesSectionProps) {
  const t = useTranslations();
  const [previewFile, setPreviewFile] = useState<Reverse分享File | null>(null);

  const getSenderDisplay = (file: Reverse分享File) => {
    if (file.uploader名称 && file.uploader邮箱) {
      return `${file.uploader名称}(${file.uploader邮箱})`;
    }
    if (file.uploader名称) return file.uploader名称;
    if (file.uploader邮箱) return file.uploader邮箱;
    return t("reverse分享s.components.fileRow.anonymous");
  };

  const formatFileSize = (size: string | number | null) => {
    if (!size) return "0 B";
    const sizeInBytes = typeof size === "string" ? parseInt(size) : size;
    if (sizeInBytes === 0) return "0 B";
    const units = ["B", "KB", "MB", "GB"];
    const k = 1024;
    const i = Math.floor(Math.log(sizeInBytes) / Math.log(k));
    return `${parseFloat((sizeInBytes / Math.pow(k, i)).toFixed(1))} ${units[i]}`;
  };

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return t("reverse分享s.modals.details.invalidDate");
    }
  };

  const handle下载 = async (file: Reverse分享File) => {
    try {
      const loadingToast = toast.loading(t("reverse分享s.modals.details.downloading") || "下载ing...");
      const response = await downloadReverse分享File(file.id);

      const link = document.createElement("a");
      link.href = response.data.url;
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.dismiss(loadingToast);
      toast.success(t("reverse分享s.modals.details.downloadSuccess"));
    } catch (error) {
      console.error("下载 error:", error);
      toast.error(t("reverse分享s.modals.details.downloadError"));
    }
  };

  const handle删除File = async (file: Reverse分享File) => {
    try {
      await deleteReverse分享File(file.id);
      toast.success(t("fileManager.deleteSuccess"));
      onFile删除d?.();
    } catch (error) {
      console.error("Error deleting file:", error);
      toast.error(t("fileManager.deleteError"));
    }
  };

  if (!files.length) {
    return null;
  }

  return (
    <>
      <div class名称="space-y-3">
        <h3 class名称="text-base font-medium text-foreground border-b pb-2">
          {t("reverse分享s.modals.details.files")} ({files.length})
        </h3>
        <div class名称="border rounded-lg bg-muted/10 p-2">
          <div class名称="grid gap-1 max-h-40 overflow-y-auto">
            {files.map((file) => {
              const { icon: FileIcon, color } = getFileIcon(file.name);
              return (
                <div key={file.id} class名称="flex items-center gap-2 p-2 bg-background rounded border mr-2 group">
                  <FileIcon class名称={`h-3.5 w-3.5 ${color} flex-shrink-0`} />
                  <div class名称="flex-1 min-w-0">
                    <div class名称="text-xs font-medium truncate max-w-[200px]" title={file.name}>
                      {file.name}
                    </div>
                    <div class名称="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{formatFileSize(file.size)}</span>
                      {(file.uploader名称 || file.uploader邮箱) && (
                        <>
                          <span>•</span>
                          <span title={getSenderDisplay(file)}>{getSenderDisplay(file)}</span>
                        </>
                      )}
                      <span>•</span>
                      <span>{formatDate(file.createdAt)}</span>
                    </div>
                  </div>
                  <div class名称="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      variant="ghost"
                      size="sm"
                      class名称="h-6 w-6 p-0"
                      onClick={() => setPreviewFile(file)}
                      title={t("reverse分享s.actions.viewDetails")}
                    >
                      <IconEye class名称="h-3 w-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      class名称="h-6 w-6 p-0"
                      onClick={() => handle下载(file)}
                      title={t("common.download")}
                    >
                      <Icon下载 class名称="h-3 w-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      class名称="h-6 w-6 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                      onClick={() => handle删除File(file)}
                      title={t("common.delete")}
                    >
                      <IconTrash class名称="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {previewFile && (
        <Reverse分享FilePreviewModal isOpen={!!previewFile} on关闭={() => setPreviewFile(null)} file={previewFile} />
      )}
    </>
  );
}
