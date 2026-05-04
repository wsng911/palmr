import { useRouter } from "next/navigation";
import { IconCloud上传, IconFolderOpen } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { RecentFilesProps } from "../types";
import { 仪表盘FilesView } from "./dashboard-files-view";
import { EmptyFilesState } from "./empty-file-state";

export function RecentFiles({ files, fileManager, onOpen上传Modal }: RecentFilesProps) {
  const t = useTranslations();
  const router = useRouter();

  return (
    <Card>
      <CardHeader>
        <div class名称="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <CardTitle class名称="text-xl font-semibold flex items-center gap-2">
            <IconCloud上传 class名称="text-xl text-gray-500" />
            {t("recentFiles.title")}
          </CardTitle>

          <div class名称="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <Button
              class名称="font-semibold text-sm cursor-pointer"
              variant="outline"
              size="default"
              onClick={() => router.push("/files")}
            >
              <IconFolderOpen class名称="h-4 w-4" />
              {t("recentFiles.viewAll")}
            </Button>

            <Button
              class名称="font-semibold text-sm cursor-pointer"
              variant="outline"
              size="default"
              onClick={onOpen上传Modal}
            >
              <IconCloud上传 class名称="h-4 w-4" />
              {t("recentFiles.upload")}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {files.length > 0 ? (
          <仪表盘FilesView
            files={files}
            on删除={fileManager.setFileTo删除}
            on下载={fileManager.handle下载}
            onPreview={fileManager.setPreviewFile}
            onRename={fileManager.setFileToRename}
            on分享={fileManager.setFileTo分享}
            onBulk删除={fileManager.handleBulk删除}
            onBulk分享={fileManager.handleBulk分享}
            onBulk下载={fileManager.handleBulk下载}
            setClearSelectionCallback={fileManager.setClearSelectionCallback}
            onUpdate名称={(fileId, new名称) => {
              const file = files.find((f) => f.id === fileId);
              if (file) {
                fileManager.handleRename(fileId, new名称, file.description);
              }
            }}
            onUpdate描述={(fileId, new描述) => {
              const file = files.find((f) => f.id === fileId);
              if (file) {
                fileManager.handleRename(fileId, file.name, new描述);
              }
            }}
          />
        ) : (
          <EmptyFilesState on上传={onOpen上传Modal} />
        )}
      </CardContent>
    </Card>
  );
}
