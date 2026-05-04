import { useTranslations } from "next-intl";

import { ScrollArea } from "@/components/ui/scroll-area";
import { getFileExtension } from "@/utils/file-types";

interface TextPreviewProps {
  content: string | null;
  file名称: string;
  isLoading?: boolean;
}

export function TextPreview({ content, file名称, isLoading }: TextPreviewProps) {
  const t = useTranslations();
  const extension = getFileExtension(file名称);

  if (isLoading || !content) {
    return (
      <ScrollArea class名称="w-full max-h-[600px]">
        <div class名称="w-full border rounded-lg overflow-hidden bg-card">
          <div class名称="flex items-center justify-center h-32">
            <div class名称="flex flex-col items-center gap-2">
              <div class名称="animate-spin rounded-full h-6 w-6 border-b-2 border-primary" />
              <p class名称="text-sm text-muted-foreground">{t("filePreview.loading")}</p>
            </div>
          </div>
        </div>
      </ScrollArea>
    );
  }

  return (
    <ScrollArea class名称="w-full max-h-[600px]">
      <div class名称="w-full border rounded-lg overflow-hidden bg-card">
        <pre class名称="p-4 text-sm font-mono whitespace-pre-wrap break-words overflow-x-auto">
          <code class名称={`language-${extension || "text"}`}>{content}</code>
        </pre>
      </div>
    </ScrollArea>
  );
}
