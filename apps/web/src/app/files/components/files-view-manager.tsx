import { useEffect, useState } from "react";
import { IconLayoutGrid, Icon搜索, IconTable } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { FilesGridSkeleton, FilesTableSkeleton } from "@/components/skeletons";
import { FilesGrid } from "@/components/tables/files-grid";
import { FilesTable } from "@/components/tables/files-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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

interface FilesViewManagerProps {
  files: File[];
  folders?: Folder[];
  searchQuery: string;
  on搜索: (query: string) => void;
  onNavigateToFolder?: (folderId: string) => void;
  on下载: (object名称: string, file名称: string) => void;
  breadcrumbs?: React.ReactNode;
  isLoading?: boolean;
  emptyStateComponent?: React.ComponentType;
  is分享Mode?: boolean;
  on创建Folder?: () => void;
  on上传?: () => void;
  on删除Folder?: (folder: Folder) => void;
  onImmediateUpdate?: (itemId: string, itemType: "file" | "folder", newParentId: string | null) => void;
  onRefresh?: () => Promise<void>;
  onRenameFolder?: (folder: Folder) => void;
  onMoveFolder?: (folder: Folder) => void;
  onMoveFile?: (file: File) => void;
  on分享Folder?: (folder: Folder) => void;
  on下载Folder?: (folderId: string, folder名称: string) => Promise<void>;
  onPreview?: (file: File) => void;
  onRename?: (file: File) => void;
  onUpdate名称?: (fileId: string, new名称: string) => void;
  onUpdate描述?: (fileId: string, new描述: string) => void;
  on分享?: (file: File) => void;
  on删除?: (file: File) => void;
  onBulk删除?: (files: File[], folders: Folder[]) => void;
  onBulk分享?: (files: File[], folders: Folder[]) => void;
  onBulk下载?: (files: File[], folders: Folder[]) => void;
  onBulkMove?: (files: File[], folders: Folder[]) => void;
  setClearSelectionCallback?: (callback: () => void) => void;
  onUpdateFolder名称?: (folderId: string, new名称: string) => void;
  onUpdateFolder描述?: (folderId: string, new描述: string) => void;
}

export type ViewMode = "table" | "grid";

const VIEW_MODE_KEY = "files-view-mode";

export function FilesViewManager({
  files,
  folders,
  searchQuery,
  on搜索,
  onNavigateToFolder,
  on下载,
  breadcrumbs,
  isLoading = false,
  emptyStateComponent: EmptyStateComponent,
  is分享Mode = false,
  on创建Folder,
  on上传,
  on删除Folder,
  onRenameFolder,
  onMoveFolder,
  onImmediateUpdate,
  onRefresh,
  onMoveFile,
  on分享Folder,
  on下载Folder,
  onPreview,
  onRename,
  onUpdate名称,
  onUpdate描述,
  on分享,
  on删除,
  onBulk删除,
  onBulk分享,
  onBulk下载,
  onBulkMove,
  setClearSelectionCallback,
  onUpdateFolder名称,
  onUpdateFolder描述,
}: FilesViewManagerProps) {
  const t = useTranslations();
  const [viewMode, setViewMode] = useState<ViewMode>(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem(VIEW_MODE_KEY) as ViewMode) || "table";
    }
    return "table";
  });

  useEffect(() => {
    localStorage.setItem(VIEW_MODE_KEY, viewMode);
  }, [viewMode]);

  const hasContent = (folders?.length || 0) > 0 || files.length > 0;
  const showEmptyState = !hasContent && !searchQuery && !isLoading;

  const isFilesMode = !is分享Mode && !!(on删除Folder || onRenameFolder || on分享 || on删除);

  const baseProps = {
    files,
    folders: folders || [],
    onNavigateToFolder,
    on创建Folder: is分享Mode ? undefined : on创建Folder,
    on上传: is分享Mode ? undefined : on上传,
    on删除Folder: is分享Mode ? undefined : on删除Folder,
    onRenameFolder: is分享Mode ? undefined : onRenameFolder,
    onMoveFolder: is分享Mode ? undefined : onMoveFolder,
    onMoveFile: is分享Mode ? undefined : onMoveFile,
    on分享Folder: is分享Mode ? undefined : on分享Folder,
    on下载Folder,
    onPreview,
    onImmediateUpdate,
    onRefresh,
    onRename: is分享Mode ? undefined : onRename,
    on下载,
    on分享: is分享Mode ? undefined : on分享,
    on删除: is分享Mode ? undefined : on删除,
    onBulk删除: is分享Mode ? undefined : onBulk删除,
    onBulk分享: is分享Mode ? undefined : onBulk分享,
    onBulk下载,
    onBulkMove: is分享Mode ? undefined : onBulkMove,
    setClearSelectionCallback,
    onUpdateFolder名称: is分享Mode ? undefined : onUpdateFolder名称,
    onUpdateFolder描述: is分享Mode ? undefined : onUpdateFolder描述,
    showBulk操作: isFilesMode || (is分享Mode && !!onBulk下载),
    is分享Mode,
  };

  const tableProps = {
    ...baseProps,
    onUpdate名称: is分享Mode ? undefined : onUpdate名称,
    onUpdate描述: is分享Mode ? undefined : onUpdate描述,
  };

  const gridProps = baseProps;

  return (
    <div class名称="space-y-4">
      {/* Breadcrumbs, 搜索 and View Controls */}
      <div class名称="flex items-center justify-between">
        <div class名称="flex-1 min-w-0">{breadcrumbs}</div>

        <div class名称="flex items-center gap-4">
          <div class名称="relative">
            <Icon搜索 class名称="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder={t("searchBar.placeholder")}
              value={searchQuery}
              onChange={(e) => on搜索(e.target.value)}
              class名称="max-w-sm pl-10"
            />
          </div>

          <div class名称="flex items-center border rounded-lg p-1">
            <Button
              variant={viewMode === "table" ? "default" : "ghost"}
              size="sm"
              class名称="h-8 px-3"
              onClick={() => setViewMode("table")}
            >
              <IconTable class名称="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="sm"
              class名称="h-8 px-3"
              onClick={() => setViewMode("grid")}
            >
              <IconLayoutGrid class名称="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {isLoading ? (
        viewMode === "table" ? (
          <FilesTableSkeleton rowCount={10} />
        ) : (
          <FilesGridSkeleton itemCount={12} />
        )
      ) : showEmptyState ? (
        EmptyStateComponent ? (
          <EmptyStateComponent />
        ) : (
          <div class名称="text-center py-6 flex flex-col items-center gap-2">
            <p class名称="text-muted-foreground">{t("files.empty.title")}</p>
          </div>
        )
      ) : (
        <div class名称="space-y-4">
          {viewMode === "table" ? <FilesTable {...tableProps} /> : <FilesGrid {...gridProps} />}

          {/* No results message */}
          {searchQuery && !hasContent && (
            <div class名称="text-center py-8">
              <p class名称="text-muted-foreground">{t("searchBar.noResults", { query: searchQuery })}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
