import { useState } from "react";
import { useTranslations } from "next-intl";

import { 创建分享Modal } from "@/components/modals/create-share-modal";
import { 删除确认ationModal } from "@/components/modals/delete-confirmation-modal";
import { Generate分享LinkModal } from "@/components/modals/generate-share-link-modal";
import { QrCodeModal } from "@/components/modals/qr-code-modal";
import { 分享操作Modals } from "@/components/modals/share-actions-modals";
import { 分享DetailsModal } from "@/components/modals/share-details-modal";
import { 分享ExpirationModal } from "@/components/modals/share-expiration-modal";
import { 分享MultipleItemsModal } from "@/components/modals/share-multiple-items-modal";
import { 分享SecurityModal } from "@/components/modals/share-security-modal";
import { listFiles } from "@/http/endpoints";
import { listFolders } from "@/http/endpoints/folders";
import { 分享sModalsProps } from "../types";

export function 分享sModals({
  is创建ModalOpen,
  on关闭创建Modal,
  shareToViewDetails,
  shareToGenerateLink,
  shareManager,
  fileManager,
  onSuccess,
  on关闭ViewDetails,
  on关闭GenerateLink,
}: 分享sModalsProps) {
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
      <创建分享Modal
        isOpen={is创建ModalOpen}
        on关闭={on关闭创建Modal}
        onSuccess={onSuccess}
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
        onSuccess={handle分享Success}
        on编辑File={fileManager.handleRename}
        on编辑Folder={shareManager.handle编辑Folder}
      />

      <QrCodeModal
        isOpen={!!shareManager.shareToViewQrCode}
        on关闭={() => shareManager.set分享ToViewQrCode(null)}
        shareLink={get分享Link(shareManager.shareToViewQrCode)}
        share名称={shareManager.shareToViewQrCode?.name || "分享"}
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

      <分享DetailsModal
        shareId={shareToViewDetails?.id || null}
        on关闭={on关闭ViewDetails}
        onUpdate名称={shareManager.handleUpdate名称}
        onUpdate描述={shareManager.handleUpdate描述}
        onUpdateSecurity={shareManager.handleUpdateSecurity}
        onUpdateExpiration={shareManager.handleUpdateExpiration}
        onGenerateLink={shareManager.handleGenerateLink}
        onManageFiles={shareManager.set分享ToManageFiles}
        refreshTrigger={shareDetailsRefresh}
        onSuccess={handle分享Success}
      />

      <Generate分享LinkModal
        share={shareToGenerateLink}
        shareId={shareToGenerateLink?.id || null}
        on关闭={on关闭GenerateLink}
        onGenerate={shareManager.handleGenerateLink}
        onSuccess={handle分享Success}
      />

      <分享SecurityModal
        shareId={shareManager.shareToManageSecurity?.id || null}
        share={shareManager.shareToManageSecurity || null}
        on关闭={() => shareManager.set分享ToManageSecurity(null)}
        onSuccess={handle分享Success}
      />

      <分享ExpirationModal
        shareId={shareManager.shareToManageExpiration?.id || null}
        share={shareManager.shareToManageExpiration || null}
        on关闭={() => shareManager.set分享ToManageExpiration(null)}
        onSuccess={handle分享Success}
      />

      <分享MultipleItemsModal
        files={fileManager.filesTo分享}
        folders={null}
        isOpen={!!fileManager.filesTo分享}
        on关闭={() => fileManager.setFilesTo分享(null)}
        onSuccess={() => {
          fileManager.handle分享BulkSuccess();
          onSuccess();
        }}
      />
    </>
  );
}
