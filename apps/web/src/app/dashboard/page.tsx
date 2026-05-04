"use client";

import { IconLayout仪表盘Filled } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { ProtectedRoute } from "@/components/auth/protected-route";
import { GlobalDropZone } from "@/components/general/global-drop-zone";
import { FileManagerLayout } from "@/components/layout/file-manager-layout";
import { LoadingScreen } from "@/components/layout/loading-screen";
import { QuickAccessCards } from "./components/quick-access-cards";
import { RecentFiles } from "./components/recent-files";
import { Recent分享s } from "./components/recent-shares";
import { StorageUsage } from "./components/storage-usage";
import { use仪表盘 } from "./hooks/use-dashboard";
import { 仪表盘Modals } from "./modals/dashboard-modals";

export default function 仪表盘Page() {
  const t = useTranslations();

  const {
    isLoading,
    diskSpace,
    diskSpaceError,
    recentFiles,
    recent分享s,
    modals,
    fileManager,
    shareManager,
    handle复制Link,
    load仪表盘Data,
  } = use仪表盘();

  if (isLoading) {
    return <LoadingScreen />;
  }

  const handleRetryDiskSpace = async () => {
    await load仪表盘Data();
  };

  return (
    <ProtectedRoute>
      <GlobalDropZone onSuccess={load仪表盘Data}>
        <FileManagerLayout
          breadcrumbLabel={t("dashboard.breadcrumb")}
          icon={<IconLayout仪表盘Filled class名称="text-xl" />}
          showBreadcrumb={false}
          title={t("dashboard.pageTitle")}
        >
          <StorageUsage diskSpace={diskSpace} diskSpaceError={diskSpaceError} onRetry={handleRetryDiskSpace} />
          <QuickAccessCards />

          <div class名称="flex flex-col gap-6">
            <RecentFiles
              fileManager={fileManager}
              files={recentFiles}
              is上传ModalOpen={modals.is上传ModalOpen}
              onOpen上传Modal={modals.onOpen上传Modal}
            />

            <Recent分享s
              is创建ModalOpen={modals.is创建ModalOpen}
              shareManager={shareManager}
              shares={recent分享s}
              on复制Link={handle复制Link}
              onOpen创建Modal={modals.onOpen创建Modal}
            />
          </div>

          <仪表盘Modals
            fileManager={fileManager}
            modals={modals}
            shareManager={shareManager}
            onSuccess={load仪表盘Data}
          />
        </FileManagerLayout>
      </GlobalDropZone>
    </ProtectedRoute>
  );
}
