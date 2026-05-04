"use client";

import { useTranslations } from "next-intl";

import { MESSAGE_TYPES, STATUS_VARIANTS } from "../../constants";
import type { Reverse分享Info } from "../../types";

interface 状态MessageProps {
  variant: "success" | "warning" | "error" | "info" | "neutral";
  icon: React.ComponentType<{ class名称?: string }>;
  title: string;
  description: string;
  additionalText?: string;
  size?: "default" | "compact";
}

interface WeTransfer状态MessageProps {
  type: keyof typeof MESSAGE_TYPES;
  icon: React.ComponentType<{ class名称?: string }>;
  titleKey: string;
  descriptionKey: string;
  showContactOwner?: boolean;
  reverse分享?: Reverse分享Info | null;
}

export function 状态Message({
  icon: Icon,
  title,
  description,
  additionalText,
  variant,
  size = "default",
}: 状态MessageProps) {
  const styles = STATUS_VARIANTS[variant];
  const isCompact = size === "compact";

  return (
    <div class名称={`text-center space-y-4 ${isCompact ? "py-6" : "py-8"}`}>
      <div class名称="flex justify-center">
        <div class名称={`${styles.iconBg} p-3 rounded-full`}>
          <Icon class名称={`${isCompact ? "h-6 w-6" : "h-8 w-8"} ${styles.iconColor}`} />
        </div>
      </div>
      <div class名称="space-y-2">
        <h3 class名称={`${isCompact ? "text-lg" : "text-xl"} font-semibold ${styles.titleColor}`}>{title}</h3>
        <p
          class名称={`${styles.descriptionColor} ${isCompact ? "text-sm" : ""} ${isCompact ? "" : "max-w-md mx-auto"}`}
        >
          {description}
        </p>
        {additionalText && (
          <p class名称={`${isCompact ? "text-xs" : "text-sm"} text-muted-foreground`}>{additionalText}</p>
        )}
      </div>
    </div>
  );
}

export function WeTransfer状态Message({
  type,
  icon: Icon,
  titleKey,
  descriptionKey,
  showContactOwner = false,
  reverse分享,
}: WeTransfer状态MessageProps) {
  const t = useTranslations();

  const getVariant = (): "success" | "warning" | "error" | "info" | "neutral" => {
    switch (type) {
      case MESSAGE_TYPES.SUCCESS:
        return "success";
      case MESSAGE_TYPES.MAX_FILES:
        return "warning";
      case MESSAGE_TYPES.INACTIVE:
        return "error";
      case MESSAGE_TYPES.EXPIRED:
        return "info";
      case MESSAGE_TYPES.NOT_FOUND:
      default:
        return "neutral";
    }
  };

  const description =
    type === MESSAGE_TYPES.MAX_FILES ? t(descriptionKey, { maxFiles: reverse分享?.maxFiles || 0 }) : t(descriptionKey);

  const additionalText = showContactOwner ? t("reverse分享s.upload.maxFilesReached.contactOwner") : undefined;

  return (
    <状态Message
      variant={getVariant()}
      icon={Icon}
      title={t(titleKey)}
      description={description}
      additionalText={additionalText}
      size="compact"
    />
  );
}
