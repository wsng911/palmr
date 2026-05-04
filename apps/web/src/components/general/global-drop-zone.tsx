"use client";

import { useCallback, useEffect, useState } from "react";
import { IconCloud上传, IconLoader, IconX } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useUppy上传 } from "@/hooks/useUppy上传";
import { checkFile, getFilePresignedUrl, registerFile } from "@/http/endpoints";
import { getFileIcon } from "@/utils/file-icons";
import { generateSafeFile名称 } from "@/utils/file-utils";
import { formatFileSize } from "@/utils/format-file-size";
import getErrorData from "@/utils/getErrorData";

interface GlobalDropZoneProps {
  onSuccess?: () => void;
  children: React.ReactNode;
  currentFolderId?: string;
}

export function GlobalDropZone({ onSuccess, children, currentFolderId }: GlobalDropZoneProps) {
  const t = useTranslations();
  const [isDragOver, setIsDragOver] = useState(false);

  const { addFiles, start上传, file上传s, removeFile, retry上传 } = useUppy上传({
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
      const response = await getFilePresignedUrl({
        filename: object名称.replace(`.${extension}`, ""),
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

  // Monitor upload completion separately from the hook
  useEffect(() => {
    // Only process if we have uploads completed
    if (file上传s.length === 0) return;

    const successCount = file上传s.filter((u) => u.status === "success").length;
    const errorCount = file上传s.filter((u) => u.status === "error").length;
    const pendingCount = file上传s.filter((u) => u.status === "pending" || u.status === "uploading").length;

    // All uploads are done (no pending/uploading)
    if (pendingCount === 0 && successCount > 0) {
      toast.success(
        errorCount > 0
          ? t("uploadFile.partialSuccess", { success: successCount, error: errorCount })
          : t("uploadFile.allSuccess", { count: successCount })
      );

      onSuccess?.();

      // Auto-remove successful uploads after 3 seconds
      setTimeout(() => {
        file上传s.forEach((upload) => {
          if (upload.status === "success") {
            removeFile(upload.id);
          }
        });
      }, 3000);
    }
  }, [file上传s, onSuccess, removeFile, t]);

  const handleDragOver = useCallback((event: DragEvent) => {
    // Check if this is a move operation (dragging existing items)
    const isMoveOperation = event.dataTransfer?.types.includes("application/x-move-item");
    if (isMoveOperation) {
      return; // Don't interfere with move operations
    }

    event.preventDefault();
    event.stopPropagation();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((event: DragEvent) => {
    // Check if this is a move operation (dragging existing items)
    const isMoveOperation = event.dataTransfer?.types.includes("application/x-move-item");
    if (isMoveOperation) {
      return; // Don't interfere with move operations
    }

    event.preventDefault();
    event.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback(
    (event: DragEvent) => {
      // Check if this is a move operation (dragging existing items)
      const isMoveOperation = event.dataTransfer?.types.includes("application/x-move-item");
      if (isMoveOperation) {
        return; // Don't interfere with move operations
      }

      event.preventDefault();
      event.stopPropagation();
      setIsDragOver(false);

      const files = event.dataTransfer?.files;
      if (!files || files.length === 0) return;

      const filesArray = Array.from(files);
      addFiles(filesArray);
      toast.info(t("uploadFile.filesQueued", { count: filesArray.length }));
    },
    [addFiles, t]
  );

  const handlePaste = useCallback(
    (event: ClipboardEvent) => {
      const target = event.target as HTMLElement;
      const isInput = target.tag名称 === "INPUT" || target.tag名称 === "TEXTAREA";
      const is密码Input = target.tag名称 === "INPUT" && (target as HTMLInputElement).type === "password";

      if (isInput && !is密码Input) {
        return;
      }

      const items = event.clipboardData?.items;
      if (!items) return;

      const imageItems = Array.from(items).filter((item) => item.type.startsWith("image/"));

      if (imageItems.length === 0) return;

      event.preventDefault();
      event.stopPropagation();

      const newFiles: File[] = [];

      imageItems.forEach((item) => {
        const file = item.getAsFile();
        if (file) {
          const timestamp = Date.now();
          const extension = file.type.split("/")[1] || "png";
          const file名称 = `pasted-${timestamp}.${extension}`;

          const renamedFile = new File([file], file名称, { type: file.type });
          newFiles.push(renamedFile);
        }
      });

      if (newFiles.length > 0) {
        addFiles(newFiles);
        toast.success(t("uploadFile.pasteSuccess", { count: newFiles.length }));
      }
    },
    [addFiles, t]
  );

  // Auto-start uploads when files are added
  useEffect(() => {
    if (file上传s.some((f) => f.status === "pending")) {
      // Wait a bit for all validations, then start upload
      const timer = setTimeout(() => {
        start上传();
      }, 200);

      return () => clearTimeout(timer);
    }
  }, [file上传s, start上传]);

  useEffect(() => {
    document.addEventListener("dragover", handleDragOver);
    document.addEventListener("dragleave", handleDragLeave);
    document.addEventListener("drop", handleDrop);
    document.addEventListener("paste", handlePaste);

    return () => {
      document.removeEventListener("dragover", handleDragOver);
      document.removeEventListener("dragleave", handleDragLeave);
      document.removeEventListener("drop", handleDrop);
      document.removeEventListener("paste", handlePaste);
    };
  }, [handleDragOver, handleDragLeave, handleDrop, handlePaste]);

  const renderFileIcon = (file名称: string) => {
    const { icon: FileIcon, color } = getFileIcon(file名称);
    return <FileIcon size={16} class名称={color} />;
  };

  const get状态Icon = (status: string) => {
    switch (status) {
      case "uploading":
        return <IconLoader size={14} class名称="animate-spin text-blue-500" />;
      case "success":
        return <IconCloud上传 size={14} class名称="text-green-500" />;
      case "error":
        return <IconX size={14} class名称="text-red-500" />;
      default:
        return null;
    }
  };

  return (
    <>
      {children}

      {isDragOver && (
        <div class名称="fixed inset-0 z-50 dark:bg-black/80 bg-white/90 border-2 border-dashed dark:border-primary/50 border-primary/90 rounded-lg m-1 flex items-center justify-center">
          <div class名称="text-center">
            <IconCloud上传 size={64} class名称="text-primary mx-auto mb-4" />
            <h3 class名称="text-2xl font-bold text-primary mb-2">{t("uploadFile.globalDrop.title")}</h3>
            <p class名称="text-lg dark:text-muted-foreground text-black">{t("uploadFile.globalDrop.description")}</p>
          </div>
        </div>
      )}

      {file上传s.length > 0 && (
        <div class名称="fixed bottom-4 right-4 z-50 max-w-sm w-full space-y-2">
          {file上传s.map((upload) => (
            <div key={upload.id} class名称="bg-background border rounded-lg shadow-lg p-3 flex items-center gap-3">
              <div class名称="flex-shrink-0">{renderFileIcon(upload.file.name)}</div>

              <div class名称="flex-1 min-w-0">
                <div class名称="flex items-center gap-2">
                  <p class名称="text-sm font-medium truncate">{upload.file.name}</p>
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
                {upload.status === "error" ? (
                  <div class名称="flex gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => retry上传(upload.id)}
                      class名称="h-6 w-6 p-0"
                      title={t("uploadFile.retry")}
                    >
                      <IconLoader size={12} />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => removeFile(upload.id)} class名称="h-6 w-6 p-0">
                      <IconX size={12} />
                    </Button>
                  </div>
                ) : upload.status === "success" ? null : (
                  <Button variant="ghost" size="sm" onClick={() => removeFile(upload.id)} class名称="h-6 w-6 p-0">
                    <IconX size={12} />
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
