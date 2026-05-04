"use client";

import { useCallback, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { useEnhancedFileManager } from "@/hooks/use-enhanced-file-manager";
import { useSecureConfigValue } from "@/hooks/use-secure-configs";
import { use分享Manager } from "@/hooks/use-share-manager";
import { getDiskSpace, listFiles, listUser分享s } from "@/http/endpoints";
import { 分享 } from "@/http/endpoints/shares/types";

export function use仪表盘() {
  const t = useTranslations();
  const [diskSpace, setDiskSpace] = useState<{
    diskSizeGB: number;
    diskUsedGB: number;
    diskAvailableGB: number;
    uploadAllowed: boolean;
  } | null>(null);
  const [diskSpaceError, setDiskSpaceError] = useState<string | null>(null);
  const [recentFiles, setRecentFiles] = useState<any[]>([]);
  const [recent分享s, setRecent分享s] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const { value: smtpEnabled } = useSecureConfigValue("smtpEnabled");

  const [is上传ModalOpen, setIs上传ModalOpen] = useState(false);
  const [is创建ModalOpen, setIs创建ModalOpen] = useState(false);

  const onOpen上传Modal = () => setIs上传ModalOpen(true);
  const on关闭上传Modal = () => setIs上传ModalOpen(false);
  const onOpen创建Modal = () => setIs创建ModalOpen(true);
  const on关闭创建Modal = () => setIs创建ModalOpen(false);

  const load仪表盘Data = useCallback(async () => {
    try {
      const loadDiskSpace = async () => {
        try {
          const diskSpaceRes = await getDiskSpace();
          setDiskSpace(diskSpaceRes.data);
          setDiskSpaceError(null);
        } catch (error: any) {
          console.warn("Failed to load disk space:", error);
          setDiskSpace(null);

          if (error.response?.status === 503 && error.response?.data?.code === "DISK_SPACE_DETECTION_FAILED") {
            setDiskSpaceError("disk_detection_failed");
          } else if (error.response?.status >= 500) {
            setDiskSpaceError("server_error");
          } else {
            setDiskSpaceError("unknown_error");
          }
        }
      };

      const loadFilesAnd分享s = async () => {
        const [filesRes, sharesRes] = await Promise.all([listFiles(), listUser分享s()]);

        const allFiles = filesRes.data.files || [];
        const sortedFiles = [...allFiles].sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        setRecentFiles(sortedFiles.slice(0, 5));

        const all分享s = sharesRes.data.shares || [];
        const sorted分享s = [...all分享s].sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        setRecent分享s(sorted分享s.slice(0, 5));
      };

      await Promise.allSettled([loadDiskSpace(), loadFilesAnd分享s()]);
    } catch (error) {
      console.error("Critical dashboard error:", error);
      toast.error(t("dashboard.loadError"));
    } finally {
      setIsLoading(false);
    }
  }, [t]);

  const fileManager = useEnhancedFileManager(load仪表盘Data);
  const shareManager = use分享Manager(load仪表盘Data);

  const handle复制Link = (share: 分享) => {
    if (!share.alias?.alias) return;
    const link = `${window.location.origin}/s/${share.alias.alias}`;

    navigator.clipboard.writeText(link);
    toast.success(t("dashboard.linkCopied"));
  };

  useEffect(() => {
    load仪表盘Data();
  }, [load仪表盘Data]);

  return {
    isLoading,
    diskSpace,
    diskSpaceError,
    recentFiles,
    recent分享s,
    modals: {
      is上传ModalOpen,
      is创建ModalOpen,
      onOpen上传Modal,
      on关闭上传Modal,
      onOpen创建Modal,
      on关闭创建Modal,
    },
    fileManager,
    shareManager,
    handle复制Link,
    load仪表盘Data,
    smtpEnabled: smtpEnabled || "false",
  };
}
