import { IconTrash } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { User删除ModalProps } from "../types";

export function User删除Modal({ isOpen, on关闭, user, on确认 }: User删除ModalProps) {
  const t = useTranslations();

  return (
    <Dialog open={isOpen} onOpenChange={on关闭}>
      <DialogContent>
        <DialogHeader class名称="flex flex-col gap-1">
          <DialogTitle class名称="flex items-center gap-2 font-semibold">
            <IconTrash size={24} class名称="mr-1" />
            {t("users.delete.title")}
          </DialogTitle>
        </DialogHeader>
        <div class名称="py-4">
          {user && (
            <p class名称="text-muted-foreground">
              {t("users.delete.confirmation", {
                first名称: user.first名称,
                last名称: user.last名称,
              })}
            </p>
          )}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={on关闭}>
            {t("common.cancel")}
          </Button>
          <Button variant="destructive" onClick={on确认}>
            {t("users.delete.confirm")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
