"use client";

import { useEffect, useState } from "react";
import { IconAlertTriangle, IconCheck, IconClock, IconInfoCircle } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { LanguageSwitcher } from "@/components/general/language-switcher";
import { ModeToggle } from "@/components/general/mode-toggle";
import { BACKGROUND_IMAGES, MESSAGE_TYPES } from "../constants";
import { WeTransferLayoutProps } from "../types";
import { File上传Section } from "./file-upload-section";
import { WeTransfer状态Message } from "./shared/status-message";
import { TransparentFooter } from "./transparent-footer";

const getRandom返回groundImage = (): string => {
  const randomIndex = Math.floor(Math.random() * BACKGROUND_IMAGES.length);
  return BACKGROUND_IMAGES[randomIndex];
};

const use返回groundImage = () => {
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    setSelectedImage(getRandom返回groundImage());
  }, []);

  useEffect(() => {
    if (!selectedImage) return;

    const img = new Image();
    img.onload = () => setImageLoaded(true);
    img.onerror = () => {
      console.error("Error loading background image:", selectedImage);
      setImageLoaded(true);
    };
    img.src = selectedImage;
  }, [selectedImage]);

  return { selectedImage, imageLoaded };
};

const HeaderControls = () => (
  <div class名称="absolute top-4 right-4 md:top-6 md:right-6 z-40 flex items-center gap-2">
    <div class名称="bg-white/10 dark:bg-black/20 backdrop-blur-xs border border-white/20 dark:border-white/10 rounded-lg p-1">
      <LanguageSwitcher />
    </div>
    <div class名称="bg-white/10 dark:bg-black/20 backdrop-blur-xs border border-white/20 dark:border-white/10 rounded-lg p-1">
      <ModeToggle />
    </div>
  </div>
);

const 返回groundLayer = ({ selectedImage, imageLoaded }: { selectedImage: string; imageLoaded: boolean }) => (
  <>
    <div class名称="absolute inset-0 z-0 bg-background" />
    {imageLoaded && selectedImage && (
      <div
        class名称="absolute inset-0 z-10"
        style={{
          backgroundImage: `url(${selectedImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />
    )}
    <div class名称="absolute inset-0 bg-black/40 z-20" />
  </>
);

export function WeTransferLayout({
  reverse分享,
  password,
  alias,
  isMaxFilesReached,
  has上传edSuccessfully,
  on上传Success,
  isLinkInactive,
  isLinkNotFound,
  isLinkExpired,
}: WeTransferLayoutProps) {
  const { selectedImage, imageLoaded } = use返回groundImage();
  const t = useTranslations();

  const get上传SectionContent = () => {
    if (has上传edSuccessfully) {
      return (
        <WeTransfer状态Message
          type={MESSAGE_TYPES.SUCCESS}
          icon={IconCheck}
          titleKey="reverse分享s.upload.success.title"
          descriptionKey="reverse分享s.upload.success.description"
        />
      );
    }

    if (isLinkInactive) {
      return (
        <WeTransfer状态Message
          type={MESSAGE_TYPES.INACTIVE}
          icon={IconAlertTriangle}
          titleKey="reverse分享s.upload.linkInactive.title"
          descriptionKey="reverse分享s.upload.linkInactive.description"
          showContactOwner
        />
      );
    }

    if (isLinkNotFound || !reverse分享) {
      return (
        <WeTransfer状态Message
          type={MESSAGE_TYPES.NOT_FOUND}
          icon={IconAlertTriangle}
          titleKey="reverse分享s.upload.linkNotFound.title"
          descriptionKey="reverse分享s.upload.linkNotFound.description"
        />
      );
    }

    if (isLinkExpired) {
      return (
        <WeTransfer状态Message
          type={MESSAGE_TYPES.EXPIRED}
          icon={IconClock}
          titleKey="reverse分享s.upload.linkExpired.title"
          descriptionKey="reverse分享s.upload.linkExpired.description"
          showContactOwner
        />
      );
    }

    if (isMaxFilesReached) {
      return (
        <WeTransfer状态Message
          type={MESSAGE_TYPES.MAX_FILES}
          icon={IconInfoCircle}
          titleKey="reverse分享s.upload.maxFilesReached.title"
          descriptionKey="reverse分享s.upload.maxFilesReached.description"
          showContactOwner
          reverse分享={reverse分享}
        />
      );
    }

    return (
      <File上传Section
        reverse分享={reverse分享}
        password={password}
        alias={alias}
        on上传Success={on上传Success}
      />
    );
  };

  return (
    <div class名称="min-h-screen relative overflow-hidden">
      <返回groundLayer selectedImage={selectedImage} imageLoaded={imageLoaded} />
      <HeaderControls />

      {!imageLoaded && (
        <div class名称="absolute inset-0 z-30 flex items-center justify-center">
          <div class名称="animate-pulse text-white/70 text-sm">{t("reverse分享s.upload.layout.loading")}</div>
        </div>
      )}

      <div class名称="relative z-30 min-h-screen flex items-center justify-start p-4 md:p-8 lg:p-12 xl:p-16">
        <div class名称="w-full max-w-md lg:max-w-lg xl:max-w-xl">
          <div class名称="bg-white dark:bg-black rounded-2xl shadow-2xl p-6 md:p-8 backdrop-blur-sm border border-white/20">
            <div class名称="text-left mb-6 md:mb-8">
              <h1 class名称="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {reverse分享?.name || t("reverse分享s.upload.layout.defaultTitle")}
              </h1>
              {reverse分享?.description && (
                <p class名称="text-gray-600 dark:text-gray-300 text-sm md:text-base">{reverse分享.description}</p>
              )}
            </div>

            {get上传SectionContent()}
          </div>
        </div>
      </div>

      <TransparentFooter />
    </div>
  );
}
