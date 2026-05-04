import { useTranslations } from "next-intl";

import { ScrollArea } from "@/components/ui/scroll-area";

interface PdfPreviewProps {
  src: string;
  file名称: string;
  pdfAsBlob: boolean;
  pdfLoadFailed: boolean;
  onLoadError: () => void;
}

export function PdfPreview({ src, file名称, pdfAsBlob, pdfLoadFailed, onLoadError }: PdfPreviewProps) {
  const t = useTranslations();

  return (
    <ScrollArea class名称="w-full">
      <div class名称="w-full min-h-[600px] border rounded-lg overflow-hidden bg-card">
        {pdfAsBlob ? (
          <iframe
            src={`${src}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
            class名称="w-full h-full min-h-[600px]"
            title={file名称}
            style={{ border: "none" }}
          />
        ) : pdfLoadFailed ? (
          <div class名称="flex items-center justify-center h-full min-h-[600px]">
            <div class名称="flex flex-col items-center gap-4">
              <div class名称="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
              <p class名称="text-muted-foreground">{t("filePreview.loadingAlternative")}</p>
            </div>
          </div>
        ) : (
          <div class名称="w-full h-full min-h-[600px] relative">
            <object
              data={`${src}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
              type="application/pdf"
              class名称="w-full h-full min-h-[600px]"
              onError={onLoadError}
            >
              <iframe
                src={`${src}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                class名称="w-full h-full min-h-[600px]"
                title={file名称}
                style={{ border: "none" }}
                onError={onLoadError}
              />
            </object>
          </div>
        )}
      </div>
    </ScrollArea>
  );
}
