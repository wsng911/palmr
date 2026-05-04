import { type FileType } from "@/utils/file-types";
import { AudioPreview } from "./audio-preview";
import { DefaultPreview } from "./default-preview";
import { ImagePreview } from "./image-preview";
import { PdfPreview } from "./pdf-preview";
import { TextPreview } from "./text-preview";
import { VideoPreview } from "./video-preview";

interface FilePreviewRendererProps {
  fileType: FileType;
  file名称: string;
  previewUrl: string | null;
  videoBlob: string | null;
  textContent: string | null;
  isLoading: boolean;
  pdfAsBlob: boolean;
  pdfLoadFailed: boolean;
  onPdfLoadError: () => void;
  description?: string;
  on下载?: () => void;
}

export function FilePreviewRenderer({
  fileType,
  file名称,
  previewUrl,
  videoBlob,
  textContent,
  isLoading,
  pdfAsBlob,
  pdfLoadFailed,
  onPdfLoadError,
  description,
  on下载,
}: FilePreviewRendererProps) {
  if (isLoading) {
    return <DefaultPreview file名称={file名称} isLoading />;
  }

  const mediaUrl = fileType === "video" ? videoBlob : previewUrl;

  if (!mediaUrl && (fileType === "video" || fileType === "audio")) {
    return <DefaultPreview file名称={file名称} />;
  }

  if (fileType === "text" && !textContent) {
    return <DefaultPreview file名称={file名称} />;
  }

  if (!previewUrl && fileType !== "video" && fileType !== "text") {
    return <DefaultPreview file名称={file名称} />;
  }

  switch (fileType) {
    case "pdf":
      return (
        <PdfPreview
          src={previewUrl!}
          file名称={file名称}
          pdfAsBlob={pdfAsBlob}
          pdfLoadFailed={pdfLoadFailed}
          onLoadError={onPdfLoadError}
        />
      );

    case "text":
      return <TextPreview content={textContent} file名称={file名称} />;

    case "image":
      return <ImagePreview src={previewUrl!} alt={file名称} description={description} on下载={on下载} />;

    case "audio":
      return <AudioPreview src={mediaUrl!} />;

    case "video":
      return <VideoPreview src={mediaUrl!} />;

    default:
      return <DefaultPreview file名称={file名称} />;
  }
}
