"use client";

import { Icon下载 } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { EmbedCodeDisplay } from "@/components/files/embed-code-display";
import { MediaEmbedLink } from "@/components/files/media-embed-link";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  Dialog描述,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useFilePreview } from "@/hooks/use-file-preview";
import { getFileIcon } from "@/utils/file-icons";
import { getFileType } from "@/utils/file-types";
import { FilePreviewRenderer } from "./previews";

interface FilePreviewModalProps {
  isOpen: boolean;
  on关闭: () => void;
  file: {
    name: string;
    object名称: string;
    type?: string;
    id?: string;
    description?: string;
  };
  isReverse分享?: boolean;
  share密码?: string;
}

export function FilePreviewModal({
  isOpen,
  on关闭,
  file,
  isReverse分享 = false,
  share密码,
}: FilePreviewModalProps) {
  const t = useTranslations();
  const previewState = useFilePreview({ file, isOpen, isReverse分享, share密码 });
  const fileType = getFileType(file.name);
  const isImage = fileType === "image";
  const isVideo = fileType === "video";
  const isAudio = fileType === "audio";

  return (
    <Dialog open={isOpen} onOpenChange={on关闭}>
      <DialogContent class名称="sm:max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle class名称="flex items-center gap-2">
            {(() => {
              const FileIcon = getFileIcon(file.name).icon;
              return <FileIcon size={24} />;
            })()}
            <span class名称="truncate">{file.name}</span>
          </DialogTitle>
          <Dialog描述 class名称="sr-only">{t("filePreview.description")}</Dialog描述>
        </DialogHeader>
        <div class名称="flex-1 overflow-auto">
          <FilePreviewRenderer
            fileType={previewState.fileType}
            file名称={file.name}
            previewUrl={previewState.previewUrl}
            videoBlob={previewState.videoBlob}
            textContent={previewState.textContent}
            isLoading={previewState.isLoading}
            pdfAsBlob={previewState.pdfAsBlob}
            pdfLoadFailed={previewState.pdfLoadFailed}
            onPdfLoadError={previewState.handlePdfLoadError}
            description={file.description}
            on下载={previewState.handle下载}
          />
          {!isReverse分享 && isImage && previewState.previewUrl && !previewState.isLoading && file.id && (
            <div class名称="mt-4 mb-2">
              <EmbedCodeDisplay imageUrl={previewState.previewUrl} file名称={file.name} fileId={file.id} />
            </div>
          )}
          {!isReverse分享 && (isVideo || isAudio) && !previewState.isLoading && file.id && (
            <div class名称="mt-4 mb-2">
              <MediaEmbedLink fileId={file.id} />
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={on关闭}>
            {t("common.close")}
          </Button>
          <Button onClick={previewState.handle下载}>
            <Icon下载 class名称="h-4 w-4" />
            {t("common.download")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
