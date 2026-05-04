import { FilesTable } from "@/components/tables/files-table";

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

interface 仪表盘FilesViewProps {
  files: File[];
  onPreview: (file: File) => void;
  onRename: (file: File) => void;
  onUpdate名称: (fileId: string, new名称: string) => void;
  onUpdate描述: (fileId: string, new描述: string) => void;
  on下载: (object名称: string, file名称: string) => void;
  on分享: (file: File) => void;
  on删除: (file: File) => void;
  onBulk删除?: (files: File[]) => void;
  onBulk分享?: (files: File[]) => void;
  onBulk下载?: (files: File[]) => void;
  setClearSelectionCallback?: (callback: () => void) => void;
}

export function 仪表盘FilesView({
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
}: 仪表盘FilesViewProps) {
  return (
    <FilesTable
      files={files}
      folders={[]}
      onPreview={onPreview}
      onRename={onRename}
      onUpdate名称={onUpdate名称}
      onUpdate描述={onUpdate描述}
      on下载={on下载}
      on分享={on分享}
      on删除={on删除}
      onBulk删除={onBulk删除 ? (files) => onBulk删除(files) : undefined}
      onBulk分享={onBulk分享 ? (files) => onBulk分享(files) : undefined}
      onBulk下载={onBulk下载 ? (files) => onBulk下载(files) : undefined}
      setClearSelectionCallback={setClearSelectionCallback}
    />
  );
}
