"use client";

import { useEffect, useState } from "react";
import { Icon下载, IconMaximize, IconX } from "@tabler/icons-react";
import { createPortal } from "react-dom";

import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";

interface ImagePreviewProps {
  src: string;
  alt: string;
  description?: string;
  on下载?: () => void;
}

export function ImagePreview({ src, alt, description, on下载 }: ImagePreviewProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleExpandClick = () => {
    setIsFullscreen(true);
  };

  const handle关闭Fullscreen = () => {
    setIsFullscreen(false);
  };

  const handle返回dropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      setIsFullscreen(false);
    }
  };

  const handle下载 = () => {
    if (on下载) {
      on下载();
    } else {
      const link = document.createElement("a");
      link.href = src;
      link.download = alt;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isFullscreen) {
        setIsFullscreen(false);
      }
    };

    if (isFullscreen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isFullscreen]);

  return (
    <>
      <AspectRatio ratio={16 / 9} class名称="bg-muted">
        <div class名称="relative group w-full h-full">
          <img
            src={src}
            alt={alt}
            class名称="object-contain w-full h-full rounded-md cursor-pointer"
            onClick={handleExpandClick}
          />
          <div class名称="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 rounded-md">
            <Button
              variant="outline"
              size="icon"
              class名称="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 hover:bg-white text-black shadow-lg h-8 w-8"
              onClick={handleExpandClick}
            >
              <IconMaximize class名称="h-4 w-4" />
            </Button>
          </div>
        </div>
      </AspectRatio>

      {isFullscreen &&
        typeof window !== "undefined" &&
        createPortal(
          <div
            class名称="fixed inset-0 z-[99999] bg-black/95 backdrop-blur-sm"
            onClick={handle返回dropClick}
            style={{ margin: 0, padding: 0 }}
          >
            <div class名称="fixed top-0 left-0 right-0 bg-transparent h-24 z-[100000] pointer-events-none">
              <div class名称="absolute top-6 right-6 flex gap-2 pointer-events-auto">
                <Button
                  variant="outline"
                  size="icon"
                  class名称="cursor-pointer bg-white/10 hover:bg-white/20 text-white border-white/20 h-10 w-10"
                  onClick={(e) => {
                    e.stopPropagation();
                    handle下载();
                  }}
                >
                  <Icon下载 class名称="h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  class名称="cursor-pointer bg-white/10 hover:bg-white/20 text-white border-white/20 h-10 w-10"
                  onClick={(e) => {
                    e.stopPropagation();
                    handle关闭Fullscreen();
                  }}
                >
                  <IconX class名称="h-6 w-6" />
                </Button>
              </div>
            </div>

            <div class名称="fixed inset-0 flex items-center justify-center pt-6">
              <div class名称="relative max-w-full max-h-full">
                <img
                  src={src}
                  alt={alt}
                  class名称="max-w-full max-h-screen w-auto h-screen object-contain pb-12"
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            </div>

            <div class名称="fixed bottom-0 left-0 right-0 z-[100000] pointer-events-none">
              <div class名称="absolute bottom-0 left-0 right-0 p-6">
                <div class名称="text-white/30">
                  <span class名称=" font-semibold mb-2 truncate">{alt}</span>
                  {description && <p class名称="text-sm text-gray-200/20 line-clamp-2">{description}</p>}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
