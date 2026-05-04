"use client";

import { useState } from "react";
import { IconFolderOpen } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { ProtectedRoute } from "@/components/auth/protected-route";
import { GlobalDropZone } from "@/components/general/global-drop-zone";
import { FileManagerLayout } from "@/components/layout/file-manager-layout";
import { MoveItemsModal } from "@/components/modals/move-items-modal";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import { moveFile } from "@/http/endpoints/files";
import { listFolders, moveFolder } from "@/http/endpoints/folders";
import { getCached下载Url } from "@/lib/download-url-cache";
import { FilesViewManager } from "./components/files-view-manager";
import { Header } from "./components/header";
import { useFileBrowser } from "./hooks/use-file-browser";
import { FilesModals } from "./modals/files-modals";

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

export default function FilesPage() {
  const t = useTranslations();
  const [itemsToMove, setItemsToMove] = useState<{ files: File[]; folders: Folder[] } | null>(null);

  const {
    isLoading,
    searchQuery,
    currentPath,
    fileManager,
    filteredFiles,
    filteredFolders,
    navigateToFolder,
    navigateToRoot,
    handle搜索,
    loadFiles,
    handleImmediateUpdate,
    modals,
    allFiles,
    allFolders,
  } = useFileBrowser();

  const handleMoveFile = (file: any) => {
    setItemsToMove({ files: [file], folders: [] });
  };

  const handleMoveFolder = (folder: any) => {
    setItemsToMove({ files: [], folders: [folder] });
  };

  const handleBulkMove = (files: File[], folders: Folder[]) => {
    setItemsToMove({ files, folders });
  };

  const handleMove = async (targetFolderId: string | null) => {
    if (!itemsToMove) return;

    try {
      if (itemsToMove.files.length > 0) {
        await Promise.all(itemsToMove.files.map((file) => moveFile(file.id, { folderId: targetFolderId })));
      }

      if (itemsToMove.folders.length > 0) {
        await Promise.all(itemsToMove.folders.map((folder) => moveFolder(folder.id, { parentId: targetFolderId })));
      }

      const itemCount = itemsToMove.files.length + itemsToMove.folders.length;
      toast.success(t("moveItems.success", { count: itemCount }));

      await loadFiles();
      setItemsToMove(null);
    } catch (error) {
      console.error("Error moving items:", error);
      toast.error(t("files.errors.moveItemsFailed"));
    }
  };

  const handle上传Success = async () => {
    await loadFiles();
    // Toast is already shown by the upload modal
  };

  const handleFolder下载 = async (folderId: string, folder名称: string) => {
    try {
      // Get all files in this folder and subfolders recursively with their paths
      const getFolderFilesWithPath = (
        targetFolderId: string,
        currentPath: string = ""
      ): Array<{ file: File; path: string }> => {
        const filesWithPath: Array<{ file: File; path: string }> = [];

        // Get direct files in this folder
        const directFiles = allFiles.filter((f) => f.folderId === targetFolderId);
        directFiles.forEach((file) => {
          filesWithPath.push({ file, path: currentPath });
        });

        // Get subfolders and process them recursively
        const subfolders = allFolders.filter((f) => f.parentId === targetFolderId);
        for (const subfolder of subfolders) {
          const subfolderPath = currentPath ? `${currentPath}/${subfolder.name}` : subfolder.name;
          filesWithPath.push(...getFolderFilesWithPath(subfolder.id, subfolderPath));
        }

        return filesWithPath;
      };

      const folderFilesWithPath = getFolderFilesWithPath(folderId);

      if (folderFilesWithPath.length === 0) {
        toast.error(t("shareManager.noFilesTo下载"));
        return;
      }

      const loadingToast = toast.loading(t("shareManager.creatingZip"));

      try {
        // Get presigned URLs for all files with their relative paths
        const downloadItems = await Promise.all(
          folderFilesWithPath.map(async ({ file, path }) => {
            const url = await getCached下载Url(file.object名称);
            return {
              url,
              name: path ? `${path}/${file.name}` : file.name,
            };
          })
        );

        // 创建 ZIP with all files
        const { downloadFilesAsZip } = await import("@/utils/zip-download");
        const zip名称 = `${folder名称}.zip`;
        await downloadFilesAsZip(downloadItems, zip名称);

        toast.dismiss(loadingToast);
        toast.success(t("shareManager.zip下载Success"));
      } catch (error) {
        toast.dismiss(loadingToast);
        toast.error(t("shareManager.zip下载Error"));
        throw error;
      }
    } catch (error) {
      console.error("Error downloading folder:", error);
      toast.error(t("share.errors.downloadFailed"));
    }
  };

  return (
    <ProtectedRoute>
      <GlobalDropZone
        onSuccess={loadFiles}
        currentFolderId={currentPath.length > 0 ? currentPath[currentPath.length - 1].id : null}
      >
        <FileManagerLayout
          breadcrumbLabel={t("files.breadcrumb")}
          icon={<IconFolderOpen size={20} />}
          title={t("files.pageTitle")}
        >
          <Card>
            <CardContent>
              <div class名称="flex flex-col gap-6">
                <Header
                  on上传={modals.onOpen上传Modal}
                  on创建Folder={() => fileManager.set创建FolderModalOpen(true)}
                />

                <FilesViewManager
                  files={filteredFiles}
                  folders={filteredFolders}
                  searchQuery={searchQuery}
                  on搜索={handle搜索}
                  on下载={fileManager.handle下载}
                  isLoading={isLoading}
                  on创建Folder={() => fileManager.set创建FolderModalOpen(true)}
                  on上传={modals.onOpen上传Modal}
                  breadcrumbs={
                    <Breadcrumb>
                      <BreadcrumbList>
                        <BreadcrumbItem>
                          <BreadcrumbLink
                            class名称="flex items-center gap-1.5 cursor-pointer transition-colors p-0.5 rounded-md"
                            onClick={navigateToRoot}
                            onDragOver={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              e.currentTarget.classList.add("bg-primary/10", "text-primary");
                            }}
                            onDragLeave={(e) => {
                              e.currentTarget.classList.remove("bg-primary/10", "text-primary");
                            }}
                            onDrop={async (e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              e.currentTarget.classList.remove("bg-primary/10", "text-primary");

                              try {
                                const itemData = e.dataTransfer.getData("text/plain");
                                const items = JSON.parse(itemData);

                                // Update UI immediately
                                items.forEach((item: any) => {
                                  handleImmediateUpdate(item.id, item.type, null);
                                });

                                // Move all items in parallel
                                const movePromises = items.map((item: any) => {
                                  if (item.type === "file") {
                                    return moveFile(item.id, { folderId: null });
                                  } else if (item.type === "folder") {
                                    return moveFolder(item.id, { parentId: null });
                                  }
                                  return Promise.resolve();
                                });

                                await Promise.all(movePromises);

                                if (items.length === 1) {
                                  toast.success(
                                    `${items[0].type === "folder" ? "Folder" : "File"} "${items[0].name}" moved to root folder`
                                  );
                                } else {
                                  toast.success(`${items.length} items moved to root folder`);
                                }
                              } catch (error) {
                                console.error("Error moving items:", error);
                                toast.error(t("files.errors.moveItemsFailed"));
                                await loadFiles();
                              }
                            }}
                          >
                            <IconFolderOpen size={16} />
                            {t("folder操作.rootFolder")}
                          </BreadcrumbLink>
                        </BreadcrumbItem>

                        {currentPath.map((folder, index) => (
                          <div key={folder.id} class名称="contents">
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                              {index === currentPath.length - 1 ? (
                                <BreadcrumbPage class名称="flex items-center gap-1.5">
                                  <IconFolderOpen size={16} />
                                  {folder.name}
                                </BreadcrumbPage>
                              ) : (
                                <BreadcrumbLink
                                  class名称="flex items-center gap-1 cursor-pointer transition-colors p-0.5 rounded-md"
                                  onClick={() => navigateToFolder(folder.id)}
                                  onDragOver={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    e.currentTarget.classList.add("bg-primary/10", "text-primary");
                                  }}
                                  onDragLeave={(e) => {
                                    e.currentTarget.classList.remove("bg-primary/10", "text-primary");
                                  }}
                                  onDrop={async (e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    e.currentTarget.classList.remove("bg-primary/10", "text-primary");

                                    try {
                                      const itemData = e.dataTransfer.getData("text/plain");
                                      const items = JSON.parse(itemData);

                                      // Filter out invalid moves
                                      const validItems = items.filter((item: any) => {
                                        if (item.id === folder.id) return false;
                                        if (item.type === "folder" && item.id === folder.id) return false;
                                        return true;
                                      });

                                      if (validItems.length === 0) {
                                        toast.error(t("files.errors.cannotMoveHere"));
                                        return;
                                      }

                                      // Update UI immediately
                                      validItems.forEach((item: any) => {
                                        handleImmediateUpdate(item.id, item.type, folder.id);
                                      });

                                      // Move all items in parallel
                                      const movePromises = validItems.map((item: any) => {
                                        if (item.type === "file") {
                                          return moveFile(item.id, { folderId: folder.id });
                                        } else if (item.type === "folder") {
                                          return moveFolder(item.id, { parentId: folder.id });
                                        }
                                        return Promise.resolve();
                                      });

                                      await Promise.all(movePromises);

                                      if (validItems.length === 1) {
                                        toast.success(
                                          `${validItems[0].type === "folder" ? "Folder" : "File"} "${validItems[0].name}" moved to "${folder.name}"`
                                        );
                                      } else {
                                        toast.success(`${validItems.length} items moved to "${folder.name}"`);
                                      }
                                    } catch (error) {
                                      console.error("Error moving items:", error);
                                      toast.error(t("files.errors.moveItemsFailed"));
                                      await loadFiles();
                                    }
                                  }}
                                >
                                  <IconFolderOpen size={16} />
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
                  on删除Folder={(folder) =>
                    fileManager.setFolderTo删除({
                      id: folder.id,
                      name: folder.name,
                    })
                  }
                  onRenameFolder={(folder) =>
                    fileManager.setFolderToRename({
                      id: folder.id,
                      name: folder.name,
                      description: folder.description || undefined,
                    })
                  }
                  onMoveFolder={handleMoveFolder}
                  onMoveFile={handleMoveFile}
                  onRefresh={loadFiles}
                  onImmediateUpdate={handleImmediateUpdate}
                  on分享Folder={fileManager.setFolderTo分享}
                  on下载Folder={handleFolder下载}
                  onPreview={fileManager.setPreviewFile}
                  onRename={fileManager.setFileToRename}
                  on分享={fileManager.setFileTo分享}
                  on删除={fileManager.setFileTo删除}
                  onBulk删除={(files, folders) => {
                    fileManager.handleBulk删除(files, folders);
                  }}
                  onBulk分享={(files, folders) => {
                    // Use enhanced bulk share that handles both files and folders
                    fileManager.handleBulk分享(files, folders);
                  }}
                  onBulk下载={(files, folders) => {
                    // Use enhanced bulk download that handles both files and folders
                    fileManager.handleBulk下载(files, folders);
                  }}
                  onBulkMove={handleBulkMove}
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
                  onUpdateFolder名称={(folderId, new名称) => {
                    const folder = filteredFolders.find((f) => f.id === folderId);
                    if (folder) {
                      fileManager.handleFolderRename(folderId, new名称, folder.description);
                    }
                  }}
                  onUpdateFolder描述={(folderId, new描述) => {
                    const folder = filteredFolders.find((f) => f.id === folderId);
                    if (folder) {
                      fileManager.handleFolderRename(folderId, folder.name, new描述);
                    }
                  }}
                  emptyStateComponent={() => (
                    <div class名称="flex flex-col items-center justify-center py-12 text-center">
                      <IconFolderOpen size={48} class名称="text-muted-foreground mb-4" />
                      <h3 class名称="text-lg font-semibold mb-2">{t("files.empty.title")}</h3>
                      <p class名称="text-muted-foreground mb-6">{t("files.empty.description")}</p>
                    </div>
                  )}
                />
              </div>
            </CardContent>
          </Card>

          <FilesModals
            fileManager={fileManager}
            modals={modals}
            onSuccess={handle上传Success}
            currentFolderId={currentPath.length > 0 ? currentPath[currentPath.length - 1].id : null}
          />

          <MoveItemsModal
            isOpen={!!itemsToMove}
            on关闭={() => setItemsToMove(null)}
            onMove={handleMove}
            itemsToMove={itemsToMove}
            getAllFolders={async () => {
              const response = await listFolders();
              return response.data.folders || [];
            }}
            currentFolderId={currentPath.length > 0 ? currentPath[currentPath.length - 1].id : null}
          />
        </FileManagerLayout>
      </GlobalDropZone>
    </ProtectedRoute>
  );
}
