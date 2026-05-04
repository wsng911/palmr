import { QrCodeModal } from "@/components/modals/qr-code-modal";
import type { 创建Reverse分享Body, UpdateReverse分享Body } from "@/http/endpoints/reverse-shares/types";
import { Reverse分享 } from "../hooks/use-reverse-shares";
import { 创建Reverse分享Modal } from "./create-reverse-share-modal";
import { 删除Reverse分享Modal } from "./delete-reverse-share-modal";
import { 编辑Reverse分享Modal } from "./edit-reverse-share-modal";
import { GenerateAliasModal } from "./generate-alias-modal";
import { ReceivedFilesModal } from "./received-files-modal";
import { Reverse分享DetailsModal } from "./reverse-share-details-modal";

interface Reverse分享sModalsProps {
  is创建ModalOpen: boolean;
  on关闭创建Modal: () => void;
  on创建Reverse分享: (data: 创建Reverse分享Body) => Promise<any>;
  isCreating: boolean;
  reverse分享To编辑: Reverse分享 | null;
  on关闭编辑Modal: () => void;
  onUpdateReverse分享: (data: UpdateReverse分享Body) => Promise<any>;
  isUpdating: boolean;
  reverse分享ToViewDetails: Reverse分享 | null;
  reverse分享ToGenerateLink: Reverse分享 | null;
  reverse分享To删除: Reverse分享 | null;
  reverse分享ToViewFiles: Reverse分享 | null;
  reverse分享ToViewQrCode: Reverse分享 | null;
  isDeleting: boolean;
  on关闭ViewDetails: () => void;
  on关闭GenerateLink: () => void;
  on关闭删除Modal: () => void;
  on关闭ViewFiles: () => void;
  on关闭ViewQrCode: () => void;
  on确认删除: (reverse分享: Reverse分享) => Promise<void>;
  on创建Alias: (reverse分享Id: string, alias: string) => Promise<void>;
  on复制Link: (reverse分享: Reverse分享) => void;
  onViewQrCode: (reverse分享: Reverse分享) => void;
  onUpdateReverse分享Data?: (id: string, data: any) => Promise<any>;
  onUpdate密码?: (id: string, data: { has密码: boolean; password?: string }) => Promise<any>;
  onToggleActive?: (id: string, isActive: boolean) => Promise<any>;
  onRefreshData?: () => Promise<void>;
  refreshReverse分享?: (id: string) => Promise<void>;
}

export function Reverse分享sModals({
  is创建ModalOpen,
  on关闭创建Modal,
  on创建Reverse分享,
  isCreating,
  reverse分享To编辑,
  on关闭编辑Modal,
  onUpdateReverse分享,
  isUpdating,
  reverse分享ToViewDetails,
  reverse分享ToGenerateLink,
  reverse分享To删除,
  reverse分享ToViewFiles,
  reverse分享ToViewQrCode,
  isDeleting,
  on关闭ViewDetails,
  on关闭GenerateLink,
  on关闭删除Modal,
  on关闭ViewFiles,
  on关闭ViewQrCode,
  on确认删除,
  on创建Alias,
  on复制Link,
  onViewQrCode,
  onUpdateReverse分享Data,
  onUpdate密码,
  onToggleActive,
  onRefreshData,
  refreshReverse分享,
}: Reverse分享sModalsProps) {
  return (
    <>
      <创建Reverse分享Modal
        isOpen={is创建ModalOpen}
        on关闭={on关闭创建Modal}
        on创建Reverse分享={on创建Reverse分享}
        isCreating={isCreating}
      />

      <编辑Reverse分享Modal
        reverse分享={reverse分享To编辑}
        isOpen={!!reverse分享To编辑}
        on关闭={on关闭编辑Modal}
        onUpdateReverse分享={onUpdateReverse分享}
        isUpdating={isUpdating}
      />

      <GenerateAliasModal
        reverse分享={reverse分享ToGenerateLink}
        isOpen={!!reverse分享ToGenerateLink}
        on关闭={on关闭GenerateLink}
        on创建Alias={on创建Alias}
        on复制Link={on复制Link}
      />

      <删除Reverse分享Modal
        reverse分享={reverse分享To删除}
        isDeleting={isDeleting}
        on关闭={on关闭删除Modal}
        on确认={on确认删除}
      />

      <Reverse分享DetailsModal
        reverse分享={reverse分享ToViewDetails}
        isOpen={!!reverse分享ToViewDetails}
        on关闭={on关闭ViewDetails}
        onUpdateReverse分享={onUpdateReverse分享Data}
        on创建Alias={on创建Alias}
        on复制Link={on复制Link}
        onUpdate密码={onUpdate密码}
        onToggleActive={onToggleActive}
        onViewQrCode={onViewQrCode}
      />

      <ReceivedFilesModal
        reverse分享={reverse分享ToViewFiles}
        isOpen={!!reverse分享ToViewFiles}
        on关闭={on关闭ViewFiles}
        onRefresh={onRefreshData}
        refreshReverse分享={refreshReverse分享}
      />

      <QrCodeModal
        isOpen={!!reverse分享ToViewQrCode}
        on关闭={on关闭ViewQrCode}
        shareLink={
          reverse分享ToViewQrCode?.alias?.alias
            ? `${typeof window !== "undefined" ? window.location.origin : ""}/r/${reverse分享ToViewQrCode.alias.alias}`
            : ""
        }
        share名称={reverse分享ToViewQrCode?.name || "Reverse 分享"}
      />
    </>
  );
}
