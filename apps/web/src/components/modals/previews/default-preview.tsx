import { useTranslations } from "next-intl";

import { getFileIcon } from "@/utils/file-icons";

interface DefaultPreviewProps {
  file名称: string;
  isLoading?: boolean;
  message?: string;
}

export function DefaultPreview({ file名称, isLoading, message }: DefaultPreviewProps) {
  const t = useTranslations();
  const { icon: FileIcon, color } = getFileIcon(file名称);

  if (isLoading) {
    return (
      <div class名称="flex flex-col items-center justify-center h-96 gap-4">
        <div class名称="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        <p class名称="text-muted-foreground">{t("filePreview.loading")}</p>
      </div>
    );
  }

  return (
    <div class名称="flex flex-col items-center justify-center h-96 gap-4">
      <FileIcon class名称={`h-12 w-12 ${color}`} />
      <p class名称="text-muted-foreground">{message || t("filePreview.notAvailable")}</p>
      <p class名称="text-sm text-muted-foreground">{t("filePreview.downloadToView")}</p>
    </div>
  );
}
