import { useState } from "react";
import { IconLayoutGrid, IconTable } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { FilesGrid } from "@/components/tables/files-grid";
import { FilesTable } from "@/components/tables/files-table";
import { Button } from "@/components/ui/button";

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

interface FilesViewProps {
  files: File[];
  folders?: Folder[];
  onPreview?: (file: File) => void;
  onRename: (file: File) => void;
  onUpdate名称: (fileId: string, new名称: string) => void;
  onUpdate描述: (fileId: string, new描述: string) => void;
  on下载: (object名称: string, file名称: string) => void;
  on分享: (file: File) => void;
  on删除: (file: File) => void;
  onBulk删除?: (files: File[], folders: Folder[]) => void;
  onBulk分享?: (files: File[], folders: Folder[]) => void;
  onBulk下载?: (files: File[], folders: Folder[]) => void;
  setClearSelectionCallback?: (callback: () => void) => void;
}

export type ViewMode = "table" | "grid";

export function FilesView({
  files,
  onPreview,
  onRename,
  onUpdate名称,
  onUpdate描述,
  on下载,
  on分享,
  on删除,
  onBulk删除,
  onBulk分享,
  onBulk下载,
  setClearSelectionCallback,
}: FilesViewProps) {
  const t = useTranslations();
  const [viewMode, setViewMode] = useState<ViewMode>("table");

  const baseProps = {
    files,
    folders: [],
    onPreview,
    onRename,
    on下载,
    on分享,
    on删除,
    onBulk删除: (files: File[], folders: Folder[]) => onBulk删除?.(files, folders),
    onBulk分享: (files: File[], folders: Folder[]) => onBulk分享?.(files, folders),
    onBulk下载: (files: File[], folders: Folder[]) => onBulk下载?.(files, folders),
    setClearSelectionCallback,
  };

  const tableProps = {
    ...baseProps,
    onUpdate名称,
    onUpdate描述,
  };

  const gridProps = baseProps;

  return (
    <div class名称="space-y-4">
      <div class名称="flex items-center justify-between">
        <div class名称="flex items-center gap-2">
          <span class名称="text-sm font-medium text-muted-foreground">{t("files.viewMode.label")}:</span>
          <div class名称="flex items-center border rounded-lg p-1">
            <Button
              variant={viewMode === "table" ? "default" : "ghost"}
              size="sm"
              class名称="h-8 px-3"
              onClick={() => setViewMode("table")}
            >
              <IconTable class名称="h-4 w-4" />
              {t("files.viewMode.table")}
            </Button>
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="sm"
              class名称="h-8 px-3"
              onClick={() => setViewMode("grid")}
            >
              <IconLayoutGrid class名称="h-4 w-4" />
              {t("files.viewMode.grid")}
            </Button>
          </div>
        </div>

        <div class名称="text-sm text-muted-foreground">{t("files.totalFiles", { count: files.length })}</div>
      </div>

      {viewMode === "table" ? <FilesTable {...tableProps} /> : <FilesGrid {...gridProps} />}
    </div>
  );
}
