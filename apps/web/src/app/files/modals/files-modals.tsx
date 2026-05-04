import { useTranslations } from "next-intl";

import { Folder操作Modals } from "@/components/modals";
import { Bulk下载Modal } from "@/components/modals/bulk-download-modal";
import { 删除确认ationModal } from "@/components/modals/delete-confirmation-modal";
import { File操作Modals } from "@/components/modals/file-actions-modals";
import { FilePreviewModal } from "@/components/modals/file-preview-modal";
import { 分享ItemModal } from "@/components/modals/share-item-modal";
import { 分享MultipleItemsModal } from "@/components/modals/share-multiple-items-modal";
import { 上传FileModal } from "@/components/modals/upload-file-modal";
import type { FilesModalsProps } from "../types";

export function FilesModals({
  fileManager,
  modals,
  onSuccess,
  currentFolderId,
}: FilesModalsProps & { currentFolderId?: string | null }) {
  const t = useTranslations();

  return (
    <>
      <上传FileModal
        isOpen={modals.is上传ModalOpen}
        on关闭={modals.on关闭上传Modal}
        onSuccess={onSuccess}
        currentFolderId={currentFolderId || undefined}
      />

      {/* Folder Modals */}
      <Folder操作Modals
        folderTo创建={fileManager.is创建FolderModalOpen}
        on关闭创建={() => fileManager.set创建FolderModalOpen(false)}
        on创建Folder={(name, description) =>
          fileManager.handle创建Folder({ name, description }, currentFolderId || undefined)
        }
        folderTo编辑={fileManager.folderToRename}
        on关闭编辑={() => fileManager.setFolderToRename(null)}
        on编辑Folder={fileManager.handleFolderRename}
        folderTo删除={fileManager.folderTo删除}
        on关闭删除={() => fileManager.setFolderTo删除(null)}
        on删除Folder={fileManager.handleFolder删除}
      />

      <FilePreviewModal
        file={fileManager.previewFile || { name: "", object名称: "" }}
        isOpen={!!fileManager.previewFile}
        on关闭={() => fileManager.setPreviewFile(null)}
      />

      <分享ItemModal
        file={fileManager.fileTo分享}
        folder={fileManager.folderTo分享}
        isOpen={!!(fileManager.fileTo分享 || fileManager.folderTo分享)}
        on关闭={() => {
          fileManager.setFileTo分享(null);
          fileManager.setFolderTo分享(null);
        }}
        onSuccess={onSuccess}
      />

      <File操作Modals
        fileTo删除={fileManager.fileTo删除}
        fileToRename={fileManager.fileToRename}
        on关闭删除={() => fileManager.setFileTo删除(null)}
        on关闭Rename={() => fileManager.setFileToRename(null)}
        on删除={fileManager.handle删除}
        onRename={fileManager.handleRename}
      />

      {/* Bulk 操作 Modals */}
      <Bulk下载Modal
        isOpen={fileManager.isBulk下载ModalOpen}
        on关闭={() => fileManager.setBulk下载ModalOpen(false)}
        on下载={(zip名称) => {
          if (fileManager.filesTo下载) {
            fileManager.handleBulk下载WithZip(fileManager.filesTo下载, zip名称);
          }
        }}
        items={[
          ...(fileManager.filesTo下载?.map((file) => ({
            id: file.id,
            name: file.name,
            size: file.size,
            type: "file" as const,
          })) || []),
          ...(fileManager.foldersTo下载?.map((folder) => ({
            id: folder.id,
            name: folder.name,
            size: folder.totalSize ? parseInt(folder.totalSize) : undefined,
            type: "folder" as const,
          })) || []),
        ]}
      />

      <删除确认ationModal
        isOpen={!!(fileManager.filesTo删除 || fileManager.foldersTo删除)}
        on关闭={() => {
          fileManager.setFilesTo删除(null);
          fileManager.setFoldersTo删除(null);
        }}
        on确认={fileManager.handle删除Bulk}
        title={t("files.bulk删除Title")}
        description={t("files.bulk删除确认ation", {
          count: (fileManager.filesTo删除?.length || 0) + (fileManager.foldersTo删除?.length || 0),
        })}
        files={fileManager.filesTo删除?.map((f) => f.name) || []}
        folders={fileManager.foldersTo删除?.map((f) => f.name) || []}
        itemType={
          (fileManager.filesTo删除?.length || 0) > 0 && (fileManager.foldersTo删除?.length || 0) > 0
            ? "mixed"
            : (fileManager.foldersTo删除?.length || 0) > 0
              ? "files"
              : "files"
        }
      />

      <分享MultipleItemsModal
        files={fileManager.filesTo分享}
        folders={fileManager.foldersTo分享}
        isOpen={!!(fileManager.filesTo分享 || fileManager.foldersTo分享)}
        on关闭={() => {
          fileManager.setFilesTo分享(null);
          fileManager.setFoldersTo分享(null);
        }}
        onSuccess={() => {
          fileManager.handle分享BulkSuccess();
          onSuccess();
        }}
      />
    </>
  );
}
