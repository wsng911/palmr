import { useTranslations } from "next-intl";

import { Card, CardContent } from "@/components/ui/card";
import { FileListProps } from "../types";
import { FilesViewManager } from "./files-view-manager";
import { Header } from "./header";
import { 搜索Bar } from "./search-bar";

export function FileList({
  files,
  filteredFiles,
  folders,
  filteredFolders,
  fileManager,
  searchQuery,
  on搜索,
  on上传,
}: FileListProps) {
  const t = useTranslations();

  return (
    <Card>
      <CardContent>
        <div class名称="flex flex-col gap-6">
          <Header on上传={on上传} />
          <搜索Bar
            filteredCount={filteredFiles.length}
            filteredFolders={filteredFolders?.length || 0}
            searchQuery={searchQuery}
            totalFiles={files.length}
            totalFolders={folders?.length || 0}
            on搜索={on搜索}
          />

          {files.length > 0 ? (
            <FilesViewManager
              files={filteredFiles}
              searchQuery={searchQuery}
              on搜索={on搜索}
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
                const file = filteredFiles.find((f) => f.id === fileId);
                if (file) {
                  fileManager.handleRename(fileId, new名称, file.description);
                }
              }}
              onUpdate描述={(fileId, new描述) => {
                const file = filteredFiles.find((f) => f.id === fileId);
                if (file) {
                  fileManager.handleRename(fileId, file.name, new描述);
                }
              }}
            />
          ) : (
            <div class名称="text-center py-6 flex flex-col items-center gap-2">
              <p class名称="text-muted-foreground">{t("files.empty.title")}</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
