import { IconAlertTriangle, IconTrash } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  Dialog描述,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Reverse分享 } from "../hooks/use-reverse-shares";

interface 删除Reverse分享ModalProps {
  reverse分享: Reverse分享 | null;
  isDeleting: boolean;
  on关闭: () => void;
  on确认: (reverse分享: Reverse分享) => Promise<void>;
}

export function 删除Reverse分享Modal({
  reverse分享,
  isDeleting,
  on关闭,
  on确认,
}: 删除Reverse分享ModalProps) {
  const t = useTranslations();

  if (!reverse分享) return null;

  const handle确认 = async () => {
    await on确认(reverse分享);
  };

  return (
    <Dialog open={!!reverse分享} onOpenChange={() => !isDeleting && on关闭()}>
      <DialogContent class名称="sm:max-w-[450px]">
        <DialogHeader>
          <div class名称="flex items-center gap-3">
            <div class名称="flex h-10 w-10 items-center justify-center rounded-full bg-destructive/10">
              <IconAlertTriangle class名称="h-5 w-5 text-destructive" />
            </div>
            <div>
              <DialogTitle class名称="text-left">{t("reverse分享s.delete.title")}</DialogTitle>
            </div>
          </div>
          <Dialog描述 class名称="text-left pt-2">{t("reverse分享s.delete.description")}</Dialog描述>
        </DialogHeader>

        {/* Informações do reverse-share a ser excluído */}
        <div class名称="rounded-lg border p-4 bg-muted/30">
          <div class名称="space-y-2">
            <h4 class名称="font-medium">{reverse分享.name || t("reverse分享s.card.untitled")}</h4>
            {reverse分享.description && <p class名称="text-sm text-muted-foreground">{reverse分享.description}</p>}
            <div class名称="flex items-center gap-4 text-xs text-muted-foreground">
              <span>
                {reverse分享.files?.length || 0} {t("reverse分享s.labels.filesReceived")}
              </span>
              {reverse分享.alias?.alias && <span>Link: /r/{reverse分享.alias.alias}</span>}
            </div>
          </div>
        </div>

        <DialogFooter class名称="gap-2">
          <Button variant="outline" onClick={on关闭} disabled={isDeleting}>
            {t("reverse分享s.delete.cancelButton")}
          </Button>
          <Button variant="destructive" onClick={handle确认} disabled={isDeleting}>
            {isDeleting ? (
              <>
                <IconTrash class名称="h-4 w-4 animate-spin" />
                {t("reverse分享s.delete.deleting")}
              </>
            ) : (
              <>
                <IconTrash class名称="h-4 w-4" />
                {t("reverse分享s.delete.confirmButton")}
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
