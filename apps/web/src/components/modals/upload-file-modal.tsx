"use client";

import { useEffect, useRef, useState } from "react";
import { IconAlertTriangle, IconCheck, IconCloud上传, IconLoader, IconTrash, IconX } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { useUppy上传 } from "@/hooks/useUppy上传";
import { checkFile, getFilePresignedUrl, registerFile } from "@/http/endpoints";
import { getFileIcon } from "@/utils/file-icons";
import { generateSafeFile名称 } from "@/utils/file-utils";
import { formatFileSize } from "@/utils/format-file-size";
import getErrorData from "@/utils/getErrorData";

interface 上传FileModalProps {
  isOpen: boolean;
  on关闭: () => void;
  onSuccess?: () => void;
  currentFolderId?: string;
}

interface 确认ationModalProps {
  isOpen: boolean;
  on确认: () => void;
  on取消: () => void;
  uploadsInProgress: number;
}

function 确认ationModal({ isOpen, on确认, on取消, uploadsInProgress }: 确认ationModalProps) {
  const t = useTranslations();

  return (
    <Dialog open={isOpen} onOpenChange={() => {}}>
      <DialogContent class名称="sm:max-w-md">
        <DialogHeader>
          <DialogTitle class名称="flex items-center gap-2">
            <IconAlertTriangle size={20} class名称="text-amber-500" />
            {t("uploadFile.confirm取消.title")}
          </DialogTitle>
        </DialogHeader>
        <div class名称="py-4">
          <p class名称="text-sm text-muted-foreground mb-2">
            {uploadsInProgress > 1
              ? t("uploadFile.confirm取消.messageMultiple", { count: uploadsInProgress })
              : t("uploadFile.confirm取消.messageSingle")}
          </p>
          <p class名称="text-sm text-amber-600 dark:text-amber-400">{t("uploadFile.confirm取消.warning")}</p>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={on取消}>
            {t("uploadFile.confirm取消.continue")}
          </Button>
          <Button variant="destructive" onClick={on确认}>
            {t("uploadFile.confirm取消.cancel")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function 上传FileModal({ isOpen, on关闭, onSuccess, currentFolderId }: 上传FileModalProps) {
  const t = useTranslations();
  const [isDragOver, setIsDragOver] = useState(false);
  const [show确认ation, setShow确认ation] = useState(false);
  const hasShownSuccessToastRef = useRef(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { addFiles, start上传, cancel上传, retry上传, removeFile, clearAll, file上传s, is上传ing } =
    useUppy上传({
      onValidate: async (file) => {
        const file名称 = file.name;
        const extension = file名称.split(".").pop() || "";
        const safeObject名称 = generateSafeFile名称(file名称);

        try {
          await checkFile({
            name: file名称,
            object名称: safeObject名称,
            size: file.size,
            extension: extension,
            folderId: currentFolderId,
          });
        } catch (error) {
          console.error("File check failed:", error);
          const errorData = getErrorData(error);
          let errorMessage = t("uploadFile.error");

          if (errorData.code === "fileSizeExceeded") {
            errorMessage = t(`uploadFile.${errorData.code}`, { maxsizemb: errorData.details || "0" });
          } else if (errorData.code === "insufficientStorage") {
            errorMessage = t(`uploadFile.${errorData.code}`, { availablespace: errorData.details || "0" });
          } else if (errorData.code) {
            errorMessage = t(`uploadFile.${errorData.code}`);
          }

          toast.error(errorMessage);
          throw new Error(errorMessage);
        }
      },
      onBefore上传: async (file) => {
        const safeObject名称 = generateSafeFile名称(file.name);
        return safeObject名称;
      },
      getPresignedUrl: async (object名称, extension) => {
        // Extract filename without extension (backend will add it)
        const filenameWithoutExt = object名称.replace(`.${extension}`, "");

        const response = await getFilePresignedUrl({
          filename: filenameWithoutExt,
          extension,
        });

        // IMPORTANT: Use the object名称 returned by backend, not the one we generated!
        // The backend generates: userId/timestamp-random-filename.extension
        const actualObject名称 = response.data.object名称;

        return { url: response.data.url, method: "PUT", actualObject名称 };
      },
      onAfter上传: async (fileId, file, object名称) => {
        const file名称 = file.name;
        const extension = file名称.split(".").pop() || "";

        await registerFile({
          name: file名称,
          object名称,
          size: file.size,
          extension,
          folderId: currentFolderId,
        });
      },
    });

  // Monitor upload completion and call onSuccess when all done
  useEffect(() => {
    // Only process if we have uploads and they're not currently uploading
    if (file上传s.length === 0 || is上传ing || hasShownSuccessToastRef.current) {
      return;
    }

    const successCount = file上传s.filter((u) => u.status === "success").length;
    const errorCount = file上传s.filter((u) => u.status === "error").length;
    const pendingCount = file上传s.filter((u) => u.status === "pending" || u.status === "uploading").length;

    // All uploads are done (no pending/uploading)
    if (pendingCount === 0 && (successCount > 0 || errorCount > 0)) {
      hasShownSuccessToastRef.current = true;

      if (successCount > 0) {
        if (errorCount > 0) {
          toast.error(t("uploadFile.partialSuccess", { success: successCount, error: errorCount }));
        } else {
          toast.success(t("uploadFile.allSuccess", { count: successCount }));
        }

        // Call parent's onSuccess to refresh the file list
        // 添加 delay to ensure backend has processed everything
        setTimeout(() => {
          onSuccess?.();
        }, 300);
      }
    }
  }, [file上传s, is上传ing, onSuccess, t]);

  // Reset toast flag and clear uploads when modal closes
  useEffect(() => {
    if (!isOpen) {
      hasShownSuccessToastRef.current = false;
      clearAll();
    }
  }, [isOpen, clearAll]);

  // Handle file input change
  const handleFileInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      addFiles(Array.from(event.target.files));
      hasShownSuccessToastRef.current = false; // Reset when adding new files
      event.target.value = ""; // Reset input
    }
  };

  // Handle drag and drop
  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (event: React.DragEvent) => {
    event.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    setIsDragOver(false);
    event.stopPropagation();

    const files = event.dataTransfer.files;
    if (files.length > 0) {
      addFiles(Array.from(files));
      hasShownSuccessToastRef.current = false; // Reset when adding new files
    }
  };

  const renderFileIcon = (file名称: string) => {
    const { icon: FileIcon, color } = getFileIcon(file名称);
    return <FileIcon size={24} class名称={color} />;
  };

  const get状态Icon = (status: string) => {
    switch (status) {
      case "uploading":
        return <IconLoader size={16} class名称="animate-spin text-blue-500" />;
      case "success":
        return <IconCheck size={16} class名称="text-green-500" />;
      case "error":
        return <IconX size={16} class名称="text-red-500" />;
      case "cancelled":
        return <IconX size={16} class名称="text-muted-foreground" />;
      default:
        return null;
    }
  };

  const handle确认关闭 = () => {
    // 取消 all uploads
    file上传s.forEach((upload) => {
      if (upload.status === "uploading") {
        cancel上传(upload.id);
      }
      // Revoke preview URLs
      if (upload.previewUrl) {
        URL.revokeObjectURL(upload.previewUrl);
      }
    });

    setShow确认ation(false);
    on关闭();
  };

  // Prevent closing while uploading
  const handle关闭 = () => {
    if (is上传ing) {
      setShow确认ation(true);
    } else {
      handle确认关闭();
    }
  };

  const handleContinue上传s = () => {
    setShow确认ation(false);
  };

  const all上传sComplete =
    file上传s.length > 0 &&
    file上传s.every((u) => u.status === "success" || u.status === "error" || u.status === "cancelled");

  const hasPending上传s = file上传s.some((u) => u.status === "pending");

  return (
    <>
      <Dialog open={isOpen} onOpenChange={handle关闭}>
        <DialogContent
          class名称="sm:max-w-2xl max-h-[80vh] overflow-hidden flex flex-col"
          onPointerDownOutside={(e) => e.preventDefault()}
          onEscapeKeyDown={(e) => e.preventDefault()}
        >
          <DialogHeader>
            <DialogTitle>{t("uploadFile.multipleTitle")}</DialogTitle>
          </DialogHeader>

          <div class名称="flex-1 overflow-hidden flex flex-col gap-4">
            <input ref={fileInputRef} class名称="hidden" type="file" multiple onChange={handleFileInputChange} />

            <div
              class名称={`border-2 border-dashed rounded-lg p-6 cursor-pointer transition-colors ${
                isDragOver ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
              }`}
              onClick={() => fileInputRef.current?.click()}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <div class名称="flex flex-col items-center gap-2">
                <IconCloud上传 size={32} class名称="text-muted-foreground" />
                <p class名称="text-foreground text-center">{t("uploadFile.selectMultipleFiles")}</p>
                <p class名称="text-sm text-muted-foreground">{t("uploadFile.dragAndDrop")}</p>
              </div>
            </div>

            {file上传s.length > 0 && (
              <div class名称="flex-1 overflow-y-auto space-y-2 max-h-96">
                {file上传s.map((upload) => (
                  <div key={upload.id} class名称="flex items-center gap-3 p-3 border rounded-lg bg-card">
                    <div class名称="flex-shrink-0">
                      {upload.previewUrl ? (
                        <img
                          src={upload.previewUrl}
                          alt={upload.file.name}
                          class名称="w-10 h-10 rounded object-cover"
                        />
                      ) : (
                        renderFileIcon(upload.file.name)
                      )}
                    </div>

                    <div class名称="flex-1 min-w-0">
                      <div class名称="flex items-center gap-2">
                        <p class名称="text-sm font-medium truncate text-foreground">{upload.file.name}</p>
                        {get状态Icon(upload.status)}
                      </div>
                      <p class名称="text-xs text-muted-foreground">{formatFileSize(upload.file.size)}</p>

                      {upload.status === "uploading" && (
                        <div class名称="mt-1">
                          <Progress value={upload.progress} class名称="h-1" />
                          <p class名称="text-xs text-muted-foreground mt-1">{upload.progress}%</p>
                        </div>
                      )}

                      {upload.status === "error" && upload.error && (
                        <p class名称="text-xs text-destructive mt-1">{upload.error}</p>
                      )}
                    </div>

                    <div class名称="flex-shrink-0">
                      {upload.status === "uploading" ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => cancel上传(upload.id)}
                          class名称="h-8 w-8 p-0"
                        >
                          <IconX size={14} />
                        </Button>
                      ) : upload.status === "success" ? null : upload.status === "error" ? (
                        <div class名称="flex gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => retry上传(upload.id)}
                            class名称="h-8 w-8 p-0"
                            title={t("uploadFile.retry")}
                          >
                            <IconLoader size={14} />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFile(upload.id)}
                            class名称="h-8 w-8 p-0"
                          >
                            <IconTrash size={14} />
                          </Button>
                        </div>
                      ) : (
                        <Button variant="ghost" size="sm" onClick={() => removeFile(upload.id)} class名称="h-8 w-8 p-0">
                          <IconTrash size={14} />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={handle关闭}>
              {all上传sComplete ? t("common.close") : t("common.cancel")}
            </Button>
            {!all上传sComplete && (
              <Button variant="default" disabled={file上传s.length === 0 || is上传ing} onClick={start上传}>
                {is上传ing ? (
                  <IconLoader class名称="h-4 w-4 animate-spin" />
                ) : (
                  <IconCloud上传 class名称="h-4 w-4" />
                )}
                {hasPending上传s ? t("uploadFile.start上传s") : t("uploadFile.upload")}
              </Button>
            )}
            {all上传sComplete && (
              <Button variant="default" onClick={handle确认关闭}>
                {t("uploadFile.finish")}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <确认ationModal
        isOpen={show确认ation}
        on确认={handle确认关闭}
        on取消={handleContinue上传s}
        uploadsInProgress={file上传s.filter((u) => u.status === "uploading").length}
      />
    </>
  );
}
