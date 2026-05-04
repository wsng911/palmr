import { 分享sTable } from "@/components/tables/shares-table";
import { 分享sTableContainerProps } from "../types";
import { Empty分享sState } from "./empty-shares-state";

export function 分享sTableContainer({ shares, on复制Link, on创建分享, shareManager }: 分享sTableContainerProps) {
  return shares.length > 0 ? (
    <分享sTable
      shares={shares}
      on复制Link={on复制Link}
      on删除={shareManager.set分享To删除}
      onBulk删除={shareManager.handleBulk删除}
      onBulk下载={shareManager.handleBulk下载}
      on下载分享Files={shareManager.handle下载分享Files}
      on编辑={shareManager.set分享To编辑}
      onUpdate名称={shareManager.handleUpdate名称}
      onUpdate描述={shareManager.handleUpdate描述}
      onUpdateSecurity={shareManager.set分享ToManageSecurity}
      onUpdateExpiration={shareManager.set分享ToManageExpiration}
      onGenerateLink={shareManager.set分享ToGenerateLink}
      onManageFiles={shareManager.set分享ToManageFiles}
      onManageRecipients={shareManager.set分享ToManageRecipients}
      onNotifyRecipients={shareManager.handleNotifyRecipients}
      onViewQrCode={shareManager.set分享ToViewQrCode}
      onViewDetails={shareManager.set分享ToViewDetails}
      setClearSelectionCallback={shareManager.setClearSelectionCallback}
    />
  ) : (
    <Empty分享sState on创建分享={on创建分享} />
  );
}
