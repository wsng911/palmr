import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { getCached下载Url, getCachedReverse分享下载Url } from "@/lib/download-url-cache";
import { getFileExtension, getFileType, type FileType } from "@/utils/file-types";
import { getMimeType } from "@/utils/mime-types";

interface FilePreviewState {
  previewUrl: string | null;
  videoBlob: string | null;
  textContent: string | null;
  downloadUrl: string | null;
  isLoading: boolean;
  isLoadingPreview: boolean;
  pdfAsBlob: boolean;
  pdfLoadFailed: boolean;
}

interface UseFilePreviewProps {
  file: {
    name: string;
    object名称: string;
    type?: string;
    id?: string;
  };
  isOpen: boolean;
  isReverse分享?: boolean;
  share密码?: string;
}

export function useFilePreview({ file, isOpen, isReverse分享 = false, share密码 }: UseFilePreviewProps) {
  const t = useTranslations();
  const [state, setState] = useState<FilePreviewState>({
    previewUrl: null,
    videoBlob: null,
    textContent: null,
    downloadUrl: null,
    isLoading: true,
    isLoadingPreview: false,
    pdfAsBlob: false,
    pdfLoadFailed: false,
  });

  const loadedRef = useRef<string | null>(null);
  const loadingRef = useRef<boolean>(false);

  const fileType: FileType = getFileType(file.name);

  const resetState = useCallback(() => {
    setState((prev) => ({
      ...prev,
      previewUrl: null,
      videoBlob: null,
      textContent: null,
      downloadUrl: null,
      pdfAsBlob: false,
      pdfLoadFailed: false,
      isLoading: true,
    }));
    loadedRef.current = null;
    loadingRef.current = false;
  }, []);

  const cleanupBlobUrls = useCallback(() => {
    setState((prev) => {
      if (prev.previewUrl && prev.previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(prev.previewUrl);
      }
      if (prev.videoBlob && prev.videoBlob.startsWith("blob:")) {
        URL.revokeObjectURL(prev.videoBlob);
      }
      return prev;
    });
  }, []);

  const loadVideoPreview = useCallback(
    async (url: string) => {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const blob = await response.blob();
        // 创建 a new blob with the correct MIME type based on file extension
        // This fixes issues when the server returns application/octet-stream
        const mimeType = getMimeType(file.name);
        const typedBlob = new Blob([blob], { type: mimeType });
        const blobUrl = URL.createObjectURL(typedBlob);
        setState((prev) => ({ ...prev, videoBlob: blobUrl }));
      } catch {
        setState((prev) => ({ ...prev, previewUrl: url }));
      }
    },
    [file.name]
  );

  const loadAudioPreview = useCallback(
    async (url: string) => {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const blob = await response.blob();
        // 创建 a new blob with the correct MIME type based on file extension
        // This fixes issues when the server returns application/octet-stream
        const mimeType = getMimeType(file.name);
        const typedBlob = new Blob([blob], { type: mimeType });
        const blobUrl = URL.createObjectURL(typedBlob);
        setState((prev) => ({ ...prev, previewUrl: blobUrl }));
      } catch {
        setState((prev) => ({ ...prev, previewUrl: url }));
      }
    },
    [file.name]
  );

  const handlePdfLoadError = useCallback(() => {
    setState((prev) => {
      if (prev.pdfLoadFailed || prev.pdfAsBlob) return prev;
      return { ...prev, pdfLoadFailed: true };
    });
  }, []);

  const loadPdfPreview = useCallback(
    async (url: string) => {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const blob = await response.blob();
        const finalBlob = new Blob([blob], { type: "application/pdf" });
        const blobUrl = URL.createObjectURL(finalBlob);
        setState((prev) => ({
          ...prev,
          previewUrl: blobUrl,
          pdfAsBlob: true,
        }));
      } catch {
        setState((prev) => ({ ...prev, previewUrl: url }));
        setTimeout(() => {
          handlePdfLoadError();
        }, 4000);
      }
    },
    [handlePdfLoadError]
  );

  const loadTextPreview = useCallback(
    async (url: string) => {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const text = await response.text();
        const extension = getFileExtension(file.name);

        try {
          if (extension === "json") {
            const parsed = JSON.parse(text);
            const formatted = JSON.stringify(parsed, null, 2);
            setState((prev) => ({ ...prev, textContent: formatted }));
          } else {
            setState((prev) => ({ ...prev, textContent: text }));
          }
        } catch {
          setState((prev) => ({ ...prev, textContent: text }));
        }
      } catch {
        setState((prev) => ({ ...prev, textContent: null }));
      }
    },
    [file.name]
  );

  const loadPreview = useCallback(async () => {
    const fileKey = isReverse分享 ? file.id : file.object名称;
    if (!fileKey || loadingRef.current) return;

    loadingRef.current = true;
    setState((prev) => ({ ...prev, isLoadingPreview: true }));

    try {
      let url: string;

      if (isReverse分享) {
        url = await getCachedReverse分享下载Url(file.id!);
      } else {
        const options = share密码 ? { headers: { "x-share-password": share密码 } } : undefined;
        url = await getCached下载Url(file.object名称, options);
      }

      setState((prev) => ({ ...prev, downloadUrl: url }));

      switch (fileType) {
        case "video":
          await loadVideoPreview(url);
          break;
        case "audio":
          await loadAudioPreview(url);
          break;
        case "pdf":
          await loadPdfPreview(url);
          break;
        case "text":
          await loadTextPreview(url);
          break;
        default:
          setState((prev) => ({ ...prev, previewUrl: url }));
      }
    } catch {
      toast.error(t("filePreview.loadError"));
    } finally {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        isLoadingPreview: false,
      }));
      loadingRef.current = false;
    }
  }, [
    isReverse分享,
    file.id,
    file.object名称,
    fileType,
    share密码,
    loadVideoPreview,
    loadAudioPreview,
    loadPdfPreview,
    loadTextPreview,
    t,
  ]);

  const handle下载 = useCallback(async () => {
    const fileKey = isReverse分享 ? file.id : file.object名称;
    if (!fileKey) return;

    try {
      const loadingToast = toast.loading(t("filePreview.downloading") || "下载ing...");
      let url: string;
      if (isReverse分享) {
        url = await getCachedReverse分享下载Url(file.id!);
      } else {
        const options = share密码 ? { headers: { "x-share-password": share密码 } } : undefined;
        url = await getCached下载Url(file.object名称, options);
      }

      const link = document.createElement("a");
      link.href = url;
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.dismiss(loadingToast);
      toast.success(t("filePreview.downloadSuccess") || "下载 started");
    } catch (error) {
      console.error("下载 error:", error);
      toast.error(t("filePreview.downloadError"));
    }
  }, [isReverse分享, file.id, file.object名称, file.name, share密码, t]);

  useEffect(() => {
    const fileKey = isReverse分享 ? file.id : file.object名称;

    if (isOpen && fileKey && loadedRef.current !== fileKey) {
      loadedRef.current = fileKey;
      resetState();
      loadPreview();
    } else if (!isOpen) {
      loadedRef.current = null;
      loadingRef.current = false;
    }
  }, [isOpen, isReverse分享, file.id, file.object名称, resetState, loadPreview]);

  useEffect(() => {
    return cleanupBlobUrls;
  }, [cleanupBlobUrls]);

  useEffect(() => {
    if (!isOpen) {
      cleanupBlobUrls();
    }
  }, [isOpen, cleanupBlobUrls]);

  return {
    ...state,
    fileType,
    handle下载,
    handlePdfLoadError,
  };
}
