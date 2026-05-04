import { useState } from "react";
import { useTranslations } from "next-intl";

import { Bulk下载Modal } from "@/components/modals/bulk-download-modal";
import { 创建分享Modal } from "@/components/modals/create-share-modal";
import { 删除确认ationModal } from "@/components/modals/delete-confirmation-modal";
import { File操作Modals } from "@/components/modals/file-actions-modals";
import { FilePreviewModal } from "@/components/modals/file-preview-modal";
import { Generate分享LinkModal } from "@/components/modals/generate-share-link-modal";
import { QrCodeModal } from "@/components/modals/qr-code-modal";
import { 分享操作Modals } from "@/components/modals/share-actions-modals";
import { 分享DetailsModal } from "@/components/modals/share-details-modal";
import { 分享ExpirationModal } from "@/components/modals/share-expiration-modal";
import { 分享ItemModal } from "@/components/modals/share-item-modal";
import { 分享MultipleItemsModal } from "@/components/modals/share-multiple-items-modal";
import { 分享SecurityModal } from "@/components/modals/share-security-modal";
import { 上传FileModal } from "@/components/modals/upload-file-modal";
import { listFiles, listFolders } from "@/http/endpoints";
import { 仪表盘ModalsProps } from "../types";

export function 仪表盘Modals({ modals, fileManager, shareManager, onSuccess }: 仪表盘ModalsProps) {
  const t = useTranslations();
  const [shareDetailsRefresh, set分享DetailsRefresh] = useState(0);

  const handle分享Success = () => {
    set分享DetailsRefresh((prev) => prev + 1);
    onSuccess();
  };

  const get分享Link = (share: any) => {
    if (!share?.alias?.alias) return "";
    return `${window.location.origin}/s/${share.alias.alias}`;
  };

  return (
    <>
      <上传FileModal isOpen={modals.is上传ModalOpen} on关闭={modals.on关闭上传Modal} onSuccess={onSuccess} />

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

      <Bulk下载Modal
        isOpen={fileManager.isBulk下载ModalOpen}
        on关闭={() => fileManager.setBulk下载ModalOpen(false)}
        on下载={(zip名称) => {
          if (fileManager.filesTo下载 || fileManager.foldersTo下载) {
            fileManager.handleBulk下载WithZip(fileManager.filesTo下载 || [], zip名称);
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
            size: folder.totalSize ? Number(folder.totalSize) : undefined,
            type: "folder" as const,
          })) || []),
        ]}
      />

      <删除确认ationModal
        isOpen={!!fileManager.filesTo删除}
        on关闭={() => fileManager.setFilesTo删除(null)}
        on确认={fileManager.handle删除Bulk}
        title={t("files.bulk删除Title")}
        description={t("files.bulk删除确认ation", { count: fileManager.filesTo删除?.length || 0 })}
        files={fileManager.filesTo删除?.map((f) => f.name) || []}
      />

      <删除确认ationModal
        isOpen={!!shareManager.sharesTo删除}
        on关闭={() => shareManager.set分享sTo删除(null)}
        on确认={shareManager.handle删除Bulk}
        title={t("share操作.bulk删除Title")}
        description={t("share操作.bulk删除确认ation", { count: shareManager.sharesTo删除?.length || 0 })}
        files={shareManager.sharesTo删除?.map((share: any) => share.name) || []}
        itemType="shares"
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

      <创建分享Modal
        isOpen={modals.is创建ModalOpen}
        on关闭={modals.on关闭创建Modal}
        onSuccess={() => {
          modals.on关闭创建Modal();
          onSuccess();
        }}
        getAllFilesAndFolders={async () => {
          const [filesResponse, foldersResponse] = await Promise.all([listFiles(), listFolders()]);
          return {
            files: filesResponse.data.files || [],
            folders: foldersResponse.data.folders || [],
          };
        }}
      />

      <分享操作Modals
        shareTo删除={shareManager.shareTo删除}
        shareTo编辑={shareManager.shareTo编辑}
        shareToManageFiles={shareManager.shareToManageFiles}
        shareToManageRecipients={shareManager.shareToManageRecipients}
        on关闭删除={() => shareManager.set分享To删除(null)}
        on关闭编辑={() => shareManager.set分享To编辑(null)}
        on关闭ManageFiles={() => shareManager.set分享ToManageFiles(null)}
        on关闭ManageRecipients={() => shareManager.set分享ToManageRecipients(null)}
        on删除={shareManager.handle删除}
        on编辑={shareManager.handle编辑}
        onManageFiles={shareManager.handleManageFiles}
        onManageRecipients={shareManager.handleManageRecipients}
        on编辑File={fileManager.handleRename}
        on编辑Folder={shareManager.handle编辑Folder}
        onSuccess={handle分享Success}
      />

      <分享DetailsModal
        shareId={shareManager.shareToViewDetails?.id || null}
        on关闭={() => shareManager.set分享ToViewDetails(null)}
        onUpdate名称={shareManager.handleUpdate名称}
        onUpdate描述={shareManager.handleUpdate描述}
        onUpdateSecurity={async () => shareManager.handleUpdateSecurity(shareManager.shareToViewDetails!)}
        onUpdateExpiration={async () => shareManager.handleUpdateExpiration(shareManager.shareToViewDetails!)}
        onGenerateLink={shareManager.handleGenerateLink}
        onManageFiles={shareManager.set分享ToManageFiles}
        refreshTrigger={shareDetailsRefresh}
        onSuccess={onSuccess}
      />

      <分享SecurityModal
        shareId={shareManager.shareToManageSecurity?.id || null}
        share={shareManager.shareToManageSecurity || null}
        on关闭={() => shareManager.set分享ToManageSecurity(null)}
        onSuccess={onSuccess}
      />

      <分享ExpirationModal
        shareId={shareManager.shareToManageExpiration?.id || null}
        share={shareManager.shareToManageExpiration || null}
        on关闭={() => shareManager.set分享ToManageExpiration(null)}
        onSuccess={onSuccess}
      />

      <Generate分享LinkModal
        share={shareManager.shareToGenerateLink || null}
        shareId={shareManager.shareToGenerateLink?.id || null}
        on关闭={() => shareManager.set分享ToGenerateLink(null)}
        onGenerate={shareManager.handleGenerateLink}
        onSuccess={onSuccess}
      />

      <QrCodeModal
        isOpen={!!shareManager.shareToViewQrCode}
        on关闭={() => shareManager.set分享ToViewQrCode(null)}
        shareLink={get分享Link(shareManager.shareToViewQrCode)}
        share名称={shareManager.shareToViewQrCode?.name || "分享"}
      />
    </>
  );
}
