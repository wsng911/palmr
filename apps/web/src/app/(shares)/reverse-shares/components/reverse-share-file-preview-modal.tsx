"use client";

import { FilePreviewModal } from "@/components/modals/file-preview-modal";
import type { Reverse分享File } from "@/http/endpoints/reverse-shares/types";

interface Reverse分享FilePreviewModalProps {
  isOpen: boolean;
  on关闭: () => void;
  file: Reverse分享File | null;
}

export function Reverse分享FilePreviewModal({ isOpen, on关闭, file }: Reverse分享FilePreviewModalProps) {
  if (!file) return null;

  const adaptedFile = {
    ...file,
    description: file.description ?? undefined,
  };

  return <FilePreviewModal isOpen={isOpen} on关闭={on关闭} file={adaptedFile} isReverse分享={true} />;
}
