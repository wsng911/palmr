"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { IconCheck, IconRotateClockwise, IconX, IconZoomIn, IconZoomOut } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import ReactCrop, { centerCrop, Crop, makeAspectCrop, PixelCrop } from "react-image-crop";

import "react-image-crop/dist/ReactCrop.css";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";

interface Image编辑ModalProps {
  isOpen: boolean;
  on关闭: () => void;
  on保存: (croppedImageFile: File) => void;
  imageFile: File | null;
}

function centerAspectCrop(mediaWidth: number, mediaHeight: number, aspect: number) {
  return centerCrop(
    makeAspectCrop(
      {
        unit: "%",
        width: 90,
      },
      aspect,
      mediaWidth,
      mediaHeight
    ),
    mediaWidth,
    mediaHeight
  );
}

export function Image编辑Modal({ isOpen, on关闭, on保存, imageFile }: Image编辑ModalProps) {
  const t = useTranslations();
  const [crop, setCrop] = useState<Crop>();
  const [completedCrop, setCompletedCrop] = useState<PixelCrop>();
  const [scale, setScale] = useState(1);
  const [rotate, setRotate] = useState(0);
  const aspect = 1;
  const [imageSrc, setImageSrc] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [isImageLoading, setIsImageLoading] = useState(false);

  const imgRef = useRef<HTMLImageElement>(null);
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (imageFile) {
      setIsImageLoading(true);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImageSrc(e.target?.result as string);
        setIsImageLoading(false);
      };
      reader.onerror = () => {
        setIsImageLoading(false);
      };
      reader.readAsDataURL(imageFile);
    }
  }, [imageFile]);

  const onImageLoad = useCallback(
    (e: React.SyntheticEvent<HTMLImageElement>) => {
      if (aspect) {
        const { width, height } = e.currentTarget;
        setCrop(centerAspectCrop(width, height, aspect));
      }
    },
    [aspect]
  );

  const handleRotate = () => {
    setRotate((prev) => (prev + 90) % 360);
  };

  const handleZoomIn = () => {
    setScale((prev) => Math.min(prev + 0.1, 3));
  };

  const handleZoomOut = () => {
    setScale((prev) => Math.max(prev - 0.1, 0.5));
  };

  const handleScaleChange = (value: number[]) => {
    setScale(value[0]);
  };

  const getCroppedImage = useCallback(async (): Promise<File | null> => {
    if (!completedCrop || !imgRef.current || !previewCanvasRef.current) {
      return null;
    }

    const image = imgRef.current;
    const canvas = previewCanvasRef.current;
    const crop = completedCrop;

    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;
    const ctx = canvas.getContext("2d");

    if (!ctx) {
      return null;
    }

    const pixelRatio = window.devicePixelRatio;
    canvas.width = crop.width * pixelRatio * scaleX;
    canvas.height = crop.height * pixelRatio * scaleY;

    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    ctx.imageSmoothingQuality = "high";

    const cropX = crop.x * scaleX;
    const cropY = crop.y * scaleY;

    const rotateRads = rotate * (Math.PI / 180);
    const centerX = image.naturalWidth / 2;
    const centerY = image.naturalHeight / 2;

    ctx.save();

    ctx.translate(-cropX, -cropY);
    ctx.translate(centerX, centerY);
    ctx.rotate(rotateRads);
    ctx.scale(scale, scale);
    ctx.translate(-centerX, -centerY);

    ctx.drawImage(image, 0, 0);

    ctx.restore();

    return new Promise<File>((resolve) => {
      canvas.toBlob(
        (blob) => {
          if (blob) {
            const file = new File([blob], "cropped-image.png", { type: "image/png" });
            resolve(file);
          }
        },
        "image/png",
        1
      );
    });
  }, [completedCrop, scale, rotate]);

  const handle保存 = async () => {
    try {
      setIsLoading(true);
      const croppedImageFile = await getCroppedImage();
      if (croppedImageFile) {
        on保存(croppedImageFile);
      }
    } catch (error) {
      console.error("Error cropping image:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handle关闭 = () => {
    setImageSrc("");
    setCrop(undefined);
    setCompletedCrop(undefined);
    setScale(1);
    setRotate(0);
    setIsImageLoading(false);
    on关闭();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handle关闭}>
      <DialogContent class名称="sm:max-w-2xl h-fit overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>{t("image编辑.title")}</DialogTitle>
        </DialogHeader>

        <div class名称="flex-1 overflow-auto">
          {isImageLoading ? (
            <div class名称="space-y-4">
              <div class名称="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                <div class名称="flex items-center gap-2">
                  <Skeleton class名称="h-8 w-20" />
                  <Skeleton class名称="h-8 w-10" />
                  <Skeleton class名称="h-8 w-10" />
                </div>
                <div class名称="flex-1 max-w-xs">
                  <Skeleton class名称="h-4 w-16 mb-2" />
                  <Skeleton class名称="h-2 w-full" />
                </div>
              </div>
              <div class名称="flex justify-center">
                <Skeleton class名称="w-96 h-96" />
              </div>
            </div>
          ) : imageSrc ? (
            <div class名称="space-y-4">
              <div class名称="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                <div class名称="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleRotate} disabled={isLoading}>
                    <IconRotateClockwise class名称="h-4 w-4" />
                    {t("image编辑.rotate")}
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleZoomOut} disabled={isLoading || scale <= 0.5}>
                    <IconZoomOut class名称="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleZoomIn} disabled={isLoading || scale >= 3}>
                    <IconZoomIn class名称="h-4 w-4" />
                  </Button>
                </div>
                <div class名称="flex-1 max-w-xs">
                  <label class名称="text-sm font-medium mb-2 block">
                    {t("image编辑.zoom")}: {Math.round(scale * 100)}%
                  </label>
                  <Slider
                    value={[scale]}
                    onValueChange={handleScaleChange}
                    max={3}
                    min={0.5}
                    step={0.1}
                    class名称="w-full"
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div class名称="flex justify-center">
                <ReactCrop
                  crop={crop}
                  onChange={(c) => setCrop(c)}
                  onComplete={(c) => setCompletedCrop(c)}
                  aspect={aspect}
                  minWidth={100}
                  minHeight={100}
                  keepSelection
                  class名称="max-w-full max-h-70%"
                >
                  <img
                    ref={imgRef}
                    alt="Crop me"
                    src={imageSrc}
                    style={{
                      transform: `scale(${scale}) rotate(${rotate}deg)`,
                      maxWidth: "100%",
                      maxHeight: "400px",
                    }}
                    onLoad={onImageLoad}
                  />
                </ReactCrop>
              </div>
            </div>
          ) : null}
        </div>

        <DialogFooter class名称="flex gap-2">
          <Button variant="outline" onClick={handle关闭} disabled={isLoading}>
            <IconX class名称="h-4 w-4" />
            {t("common.cancel")}
          </Button>
          <Button onClick={handle保存} disabled={isLoading || !completedCrop}>
            <IconCheck class名称="h-4 w-4" />
            {isLoading ? t("common.saving") : t("common.save")}
          </Button>
        </DialogFooter>

        {/* Hidden canvas for generating cropped image */}
        <canvas
          ref={previewCanvasRef}
          style={{
            display: "none",
          }}
        />
      </DialogContent>
    </Dialog>
  );
}
