import { useRouter } from "next/navigation";
import { IconPlus, Icon分享 } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { 分享sTable } from "@/components/tables/shares-table";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Recent分享sProps } from "../types";
import { Empty分享sState } from "./empty-shares-state";

export function Recent分享s({ shares, shareManager, onOpen创建Modal, on复制Link }: Recent分享sProps) {
  const t = useTranslations();
  const router = useRouter();

  return (
    <Card>
      <CardContent>
        <div class名称="flex flex-col gap-6">
          <div class名称="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <h2 class名称="text-xl font-semibold flex items-center gap-2">
              <Icon分享 class名称="text-xl text-gray-500" />
              {t("recent分享s.title")}
            </h2>

            <div class名称="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <Button
                class名称="font-semibold text-sm cursor-pointer"
                variant="outline"
                size="default"
                onClick={() => router.push("/shares")}
              >
                <Icon分享 class名称="h-4 w-4" />
                {t("recent分享s.viewAll")}
              </Button>

              <Button
                class名称="font-semibold text-sm cursor-pointer"
                variant="outline"
                size="default"
                onClick={onOpen创建Modal}
              >
                <IconPlus class名称="h-4 w-4" />
                {t("recent分享s.create分享")}
              </Button>
            </div>
          </div>

          {shares.length > 0 ? (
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
            <Empty分享sState on创建={onOpen创建Modal} />
          )}
        </div>
      </CardContent>
    </Card>
  );
}
