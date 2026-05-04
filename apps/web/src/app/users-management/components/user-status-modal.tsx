import { DialogTitle } from "@radix-ui/react-dialog";
import { IconUser } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader } from "@/components/ui/dialog";
import { User状态ModalProps } from "../types";

export function User状态Modal({ isOpen, on关闭, user, on确认 }: User状态ModalProps) {
  const t = useTranslations();

  return (
    <Dialog open={isOpen} onOpenChange={on关闭}>
      <DialogContent>
        <DialogHeader class名称="flex flex-col gap-1">
          <DialogTitle class名称="flex items-center gap-2 font-semibold">
            <IconUser size={24} class名称="mr-1" />
            {t("users.status.title")}
          </DialogTitle>
        </DialogHeader>
        <div class名称="py-4">
          {user && (
            <p>
              {t("users.status.confirmation", {
                action: user.isActive ? t("users.status.deactivate") : t("users.status.activate"),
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
          <Button variant={user?.isActive ? "destructive" : "default"} onClick={on确认}>
            {user?.isActive ? t("users.status.deactivate") : t("users.status.activate")} {t("users.status.user")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
