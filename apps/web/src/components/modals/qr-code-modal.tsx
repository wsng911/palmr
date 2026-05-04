import { useState } from "react";
import { Icon下载 } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import QRCode from "react-qr-code";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  Dialog描述,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface QrCodeModalProps {
  isOpen: boolean;
  on关闭: () => void;
  shareLink: string;
  share名称: string;
}

export function QrCodeModal({ isOpen, on关闭, shareLink, share名称 }: QrCodeModalProps) {
  const t = useTranslations();
  const [is下载ing, setIs下载ing] = useState(false);

  const downloadQRCode = () => {
    setIs下载ing(true);

    // Get the SVG element
    const svg = document.getElementById("share-qr-code");
    if (!svg) {
      setIs下载ing(false);
      return;
    }

    // 创建 a canvas
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    // Set dimensions (with some padding)
    const padding = 20;
    canvas.width = 256 + padding * 2;
    canvas.height = 256 + padding * 2;

    // Fill white background
    if (ctx) {
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Convert SVG to data URL
      const svgData = new XMLSerializer().serializeToString(svg);
      const img = new Image();

      img.onload = () => {
        // Draw the image in the center of the canvas with padding
        ctx.drawImage(img, padding, padding, 256, 256);

        // 创建 a download link
        const link = document.createElement("a");
        link.download = `${share名称.replace(/[^a-z0-9]/gi, "-").toLowerCase()}-qr-code.png`;
        link.href = canvas.toDataURL("image/png");
        link.click();

        setIs下载ing(false);
      };

      img.src = `data:image/svg+xml;base64,${btoa(svgData)}`;
    } else {
      setIs下载ing(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && on关闭()}>
      <DialogContent class名称="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t("qrCodeModal.title", { defaultValue: "分享 QR Code" })}</DialogTitle>
          <Dialog描述>
            {t("qrCodeModal.description", { defaultValue: "Scan this QR code to access the shared files." })}
          </Dialog描述>
        </DialogHeader>

        <div class名称="flex flex-col items-center justify-center">
          <div class名称="p-4 bg-white rounded-lg">
            <QRCode id="share-qr-code" value={shareLink} size={256} level="H" fgColor="#000000" bgColor="#FFFFFF" />
          </div>
          <p class名称="mt-4 text-sm text-muted-foreground text-center max-w-full break-all">{shareLink}</p>
        </div>

        <DialogFooter class名称="sm:justify-between flex-row">
          <Button variant="outline" onClick={on关闭} class名称="mt-2 sm:mt-0">
            {t("common.close")}
          </Button>
          <Button onClick={downloadQRCode} class名称="mt-2 sm:mt-0" disabled={is下载ing}>
            <Icon下载 class名称="h-4 w-4" />
            {t("qrCodeModal.download", { defaultValue: "下载 QR Code" })}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
