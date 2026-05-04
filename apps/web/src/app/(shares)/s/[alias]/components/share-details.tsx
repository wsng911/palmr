import { useState } from "react";
import { Icon下载, IconFolderOff, Icon分享 } from "@tabler/icons-react";
import { format } from "date-fns";
import { useTranslations } from "next-intl";

import { FilesViewManager } from "@/app/files/components/files-view-manager";
import { FilePreviewModal } from "@/components/modals/file-preview-modal";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 分享DetailsProps } from "../types";

interface File {
  id: string;
  name: string;
  description?: string;
  extension: string;
  size: number;
  object名称: string;
  userId: string;
  folderId?: string;
  createdAt: string;
  updatedAt: string;
}

interface Folder {
  id: string;
  name: string;
  description?: string;
  object名称: string;
  parentId?: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
  totalSize?: string;
  _count?: {
    files: number;
    children: number;
  };
}

interface 分享DetailsPropsExtended extends Omit<分享DetailsProps, "onBulk下载"> {
  onBulk下载?: () => Promise<void>;
  onSelectedItemsBulk下载?: (files: File[], folders: Folder[]) => Promise<void>;
  folders: Folder[];
  files: File[];
  path: Folder[];
  isBrowseLoading: boolean;
  searchQuery: string;
  navigateToFolder: (folderId?: string) => void;
  handle搜索: (query: string) => void;
}

export function 分享Details({
  share,
  password,
  on下载,
  onBulk下载,
  onSelectedItemsBulk下载,
  folders,
  files,
  path,
  isBrowseLoading,
  searchQuery,
  navigateToFolder,
  handle搜索,
}: 分享DetailsPropsExtended) {
  const t = useTranslations();
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<{ name: string; object名称: string; type?: string } | null>(null);

  const shareHasItems = (share.files && share.files.length > 0) || (share.folders && share.folders.length > 0);
  const total分享Items = (share.files?.length || 0) + (share.folders?.length || 0);
  const hasMultipleFiles = total分享Items > 1;

  const handleFolder下载 = async (folderId: string, folder名称: string) => {
    // Use the download handler from the hook which uses toast.promise
    await on下载(`folder:${folderId}`, folder名称);
  };

  return (
    <>
      <Card>
        <CardContent>
          <div class名称="flex flex-col gap-6">
            <div class名称="flex flex-col gap-2">
              <div class名称="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div class名称="flex items-center gap-2">
                  <Icon分享 class名称="w-6 h-6 text-muted-foreground" />
                  <h1 class名称="text-2xl font-semibold">{share.name || t("share.details.untitled")}</h1>
                </div>
                {shareHasItems && hasMultipleFiles && (
                  <Button onClick={onBulk下载} class名称="flex items-center gap-2 w-full sm:w-auto">
                    <Icon下载 class名称="w-4 h-4" />
                    {t("share.downloadAll")}
                  </Button>
                )}
              </div>
              {share.description && <p class名称="text-muted-foreground">{share.description}</p>}
              <div class名称="flex gap-4 text-sm text-muted-foreground">
                <span>
                  {t("share.details.created", {
                    date: format(new Date(share.createdAt), "MM/dd/yyyy HH:mm"),
                  })}
                </span>
                {share.expiration && (
                  <span>
                    {t("share.details.expires", {
                      date: format(new Date(share.expiration), "MM/dd/yyyy HH:mm"),
                    })}
                  </span>
                )}
              </div>
            </div>

            <FilesViewManager
              files={files}
              folders={folders}
              searchQuery={searchQuery}
              on搜索={handle搜索}
              on下载={on下载}
              onBulk下载={onSelectedItemsBulk下载}
              isLoading={isBrowseLoading}
              is分享Mode={true}
              emptyStateComponent={() => (
                <div class名称="text-center py-16">
                  <div class名称="flex justify-center mb-6">
                    <IconFolderOff class名称="h-24 w-24 text-muted-foreground/30" />
                  </div>
                  <h3 class名称="text-lg font-semibold text-foreground mb-2">{t("fileSelector.noFilesIn分享")}</h3>
                  <p class名称="text-muted-foreground max-w-sm mx-auto">{t("files.empty.description")}</p>
                </div>
              )}
              breadcrumbs={
                <Breadcrumb>
                  <BreadcrumbList>
                    <BreadcrumbItem>
                      <BreadcrumbLink
                        class名称="flex items-center gap-1 cursor-pointer"
                        onClick={() => navigateToFolder()}
                      >
                        <Icon分享 size={16} />
                        {t("folder操作.rootFolder")}
                      </BreadcrumbLink>
                    </BreadcrumbItem>

                    {path.map((folder, index) => (
                      <div key={folder.id} class名称="contents">
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                          {index === path.length - 1 ? (
                            <BreadcrumbPage>{folder.name}</BreadcrumbPage>
                          ) : (
                            <BreadcrumbLink class名称="cursor-pointer" onClick={() => navigateToFolder(folder.id)}>
                              {folder.name}
                            </BreadcrumbLink>
                          )}
                        </BreadcrumbItem>
                      </div>
                    ))}
                  </BreadcrumbList>
                </Breadcrumb>
              }
              onNavigateToFolder={navigateToFolder}
              on下载Folder={handleFolder下载}
              onPreview={(file) => {
                setSelectedFile({ name: file.name, object名称: file.object名称 });
                setIsPreviewOpen(true);
              }}
            />
          </div>
        </CardContent>
      </Card>

      {selectedFile && (
        <FilePreviewModal
          isOpen={isPreviewOpen}
          on关闭={() => {
            setIsPreviewOpen(false);
            setSelectedFile(null);
          }}
          file={selectedFile}
          share密码={password}
        />
      )}
    </>
  );
}
