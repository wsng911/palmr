"use client";

import { useEffect, useState } from "react";
import { Icon复制, Icon下载 } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import QRCode from "react-qr-code";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { 分享 } from "@/http/endpoints/shares/types";
import { customNanoid } from "@/lib/utils";

interface Generate分享LinkModalProps {
  shareId: string | null;
  share: 分享 | null;
  on关闭: () => void;
  onSuccess: () => void;
  onGenerate: (shareId: string, alias: string) => Promise<void>;
}

const generateCustomId = () => customNanoid(10, "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ");

export function Generate分享LinkModal({
  shareId,
  share,
  on关闭,
  onSuccess,
  onGenerate,
}: Generate分享LinkModalProps) {
  const t = useTranslations();
  const [alias, setAlias] = useState(() => generateCustomId());
  const [isLoading, setIsLoading] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");
  const [is编辑, setIs编辑] = useState(false);
  const [is下载ing, setIs下载ing] = useState(false);

  useEffect(() => {
    if (shareId && share?.alias?.alias) {
      setIs编辑(true);
      setAlias(share.alias.alias);
    } else {
      setIs编辑(false);
      setAlias(generateCustomId());
    }
    setGeneratedLink("");
  }, [shareId, share]);

  const handleGenerate = async () => {
    if (!shareId) return;

    try {
      setIsLoading(true);
      await onGenerate(shareId, alias);
      const link = `${window.location.origin}/s/${alias}`;

      setGeneratedLink(link);
      onSuccess();
      toast.success(t("generate分享Link.success"));
    } catch {
      toast.error(t("generate分享Link.error"));
    } finally {
      setIsLoading(false);
    }
  };

  const handle复制Link = () => {
    navigator.clipboard.writeText(generatedLink);
    toast.success(t("generate分享Link.copied"));
  };

  const downloadQRCode = () => {
    setIs下载ing(true);

    // Get the SVG element
    const svg = document.getElementById("share-link-qr-code");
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
        link.download = `${share?.name?.replace(/[^a-z0-9]/gi, "-").toLowerCase() || "share"}-qr-code.png`;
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
    <Dialog open={!!shareId} onOpenChange={() => on关闭()}>
      <DialogContent class名称="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {is编辑 ? t("generate分享Link.updateTitle") : t("generate分享Link.generateTitle")}
          </DialogTitle>
        </DialogHeader>
        {!generatedLink ? (
          <div class名称="space-y-4">
            <p class名称="text-sm text-muted-foreground">
              {is编辑 ? t("generate分享Link.update描述") : t("generate分享Link.generate描述")}
            </p>
            <Input
              placeholder={t("generate分享Link.aliasPlaceholder")}
              value={alias}
              onChange={(e) => setAlias(e.target.value)}
            />
          </div>
        ) : (
          <div class名称="space-y-6">
            <p class名称="text-sm text-muted-foreground text-left">
              {t("generate分享Link.ready描述", {
                defaultValue:
                  "Your share link is ready. You can scan the QR code directly, download it for later use, or copy the link below.",
              })}
            </p>
            <div class名称="flex flex-col items-center justify-center">
              <div class名称="p-4 bg-white rounded-lg">
                <QRCode
                  id="share-link-qr-code"
                  value={generatedLink}
                  size={200}
                  level="H"
                  fgColor="#000000"
                  bgColor="#FFFFFF"
                />
              </div>
            </div>

            <div class名称="space-y-2">
              <div class名称="flex space-x-2">
                <Input readOnly value={generatedLink} class名称="flex-1" />
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handle复制Link}
                  title={t("generate分享Link.copyButton")}
                >
                  <Icon复制 class名称="h-4 w-4" />
                </Button>
              </div>
            </div>

            <DialogFooter>
              <Button onClick={downloadQRCode} disabled={is下载ing}>
                <Icon下载 class名称="h-4 w-4" />
                {t("qrCodeModal.download")}
              </Button>
            </DialogFooter>
          </div>
        )}
        {!generatedLink && (
          <DialogFooter>
            <Button disabled={!alias || isLoading} onClick={handleGenerate}>
              {is编辑 ? t("generate分享Link.updateButton") : t("generate分享Link.generateButton")}
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
