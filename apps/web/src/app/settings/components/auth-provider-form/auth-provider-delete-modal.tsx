import { IconTrash } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface AuthProvider删除ModalProps {
  isOpen: boolean;
  on关闭: () => void;
  provider: { id: string; name: string; display名称: string } | null;
  on确认: () => Promise<void>;
  isDeleting: boolean;
}

export function AuthProvider删除Modal({
  isOpen,
  on关闭,
  provider,
  on确认,
  isDeleting,
}: AuthProvider删除ModalProps) {
  const t = useTranslations();

  const handle确认 = async () => {
    await on确认();
  };

  return (
    <Dialog open={isOpen} onOpenChange={() => !isDeleting && on关闭()}>
      <DialogContent class名称="sm:max-w-md">
        <DialogHeader>
          <DialogTitle class名称="flex items-center gap-2 text-destructive">
            <IconTrash size={20} />
            {t("authProviders.deleteModal.title")}
          </DialogTitle>
        </DialogHeader>

        <div class名称="space-y-4">
          <p class名称="text-sm text-muted-foreground">
            {t("authProviders.deleteModal.confirmMessage", { display名称: provider?.display名称 || "" })}
          </p>

          {provider && (
            <div class名称="rounded-lg border p-4 bg-muted/30">
              <div class名称="space-y-2">
                <h4 class名称="font-medium">{provider.display名称}</h4>
                <p class名称="text-sm text-muted-foreground">
                  {t("authProviders.deleteModal.providerId", { name: provider.name })}
                </p>
              </div>
            </div>
          )}
        </div>

        <DialogFooter class名称="flex gap-2">
          <Button variant="outline" onClick={on关闭} disabled={isDeleting}>
            {t("authProviders.deleteModal.cancel")}
          </Button>
          <Button variant="destructive" onClick={handle确认} disabled={isDeleting}>
            {isDeleting ? (
              <>
                <IconTrash class名称="h-4 w-4 animate-spin" />
                {t("authProviders.deleteModal.deleting")}
              </>
            ) : (
              <>
                <IconTrash class名称="h-4 w-4" />
                {t("authProviders.deleteModal.delete")}
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
