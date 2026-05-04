import { Icon编辑, IconTrash } from "@tabler/icons-react";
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
import { Input } from "@/components/ui/input";

interface File操作ModalsProps {
  fileToRename: { id: string; name: string; description?: string } | null;
  fileTo删除: { id: string; name: string } | null;
  onRename: (fileId: string, new名称: string, description?: string) => Promise<void>;
  on删除: (fileId: string) => Promise<void>;
  on关闭Rename: () => void;
  on关闭删除: () => void;
}

export function File操作Modals({
  fileToRename,
  fileTo删除,
  onRename,
  on删除,
  on关闭Rename,
  on关闭删除,
}: File操作ModalsProps) {
  const t = useTranslations();

  const splitFile名称 = (full名称: string) => {
    const lastDotIndex = full名称.lastIndexOf(".");

    return lastDotIndex === -1
      ? { name: full名称, extension: "" }
      : {
          name: full名称.substring(0, lastDotIndex),
          extension: full名称.substring(lastDotIndex),
        };
  };

  return (
    <>
      <Dialog open={!!fileToRename} onOpenChange={() => on关闭Rename()}>
        <DialogContent class名称="sm:max-w-md">
          <DialogHeader>
            <DialogTitle class名称="flex items-center gap-2">
              <Icon编辑 size={20} />
              {t("file操作.editFile")}
            </DialogTitle>
          </DialogHeader>
          {fileToRename && (
            <div class名称="flex flex-col gap-4">
              <div class名称="flex flex-col gap-2">
                <Input
                  defaultValue={splitFile名称(fileToRename.name).name}
                  placeholder={t("file操作.namePlaceholder")}
                  onKeyUp={(e) => {
                    if (e.key === "Enter" && fileToRename) {
                      const new名称 = e.currentTarget.value + splitFile名称(fileToRename.name).extension;
                      onRename(fileToRename.id, new名称);
                    }
                  }}
                />
                <p class名称="text-sm text-muted-foreground">
                  {t("file操作.extension")}: {splitFile名称(fileToRename.name).extension}
                </p>
              </div>
              <Input
                defaultValue={fileToRename.description || ""}
                placeholder={t("file操作.descriptionPlaceholder")}
              />
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={on关闭Rename}>
              {t("common.cancel")}
            </Button>
            <Button
              onClick={() => {
                const nameInput = document.querySelector(
                  `input[placeholder="${t("file操作.namePlaceholder")}"]`
                ) as HTMLInputElement;
                const descInput = document.querySelector(
                  `input[placeholder="${t("file操作.descriptionPlaceholder")}"]`
                ) as HTMLInputElement;

                if (fileToRename && nameInput && descInput) {
                  const new名称 = nameInput.value + splitFile名称(fileToRename.name).extension;
                  onRename(fileToRename.id, new名称, descInput.value);
                }
              }}
            >
              {t("common.save")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!fileTo删除} onOpenChange={() => on关闭删除()}>
        <DialogContent class名称="sm:max-w-md">
          <DialogHeader>
            <DialogTitle class名称="flex items-center gap-2">
              <IconTrash size={20} />
              {t("file操作.deleteFile")}
            </DialogTitle>
          </DialogHeader>
          <Dialog描述>
            <p class名称="text-base font-semibold mb-2 text-foreground">{t("file操作.delete确认ation")}</p>
            <p>
              {(fileTo删除?.name &&
                (fileTo删除.name.length > 50 ? fileTo删除.name.substring(0, 50) + "..." : fileTo删除.name)) ||
                ""}
            </p>
            <p class名称="text-sm  mt-2 text-amber-500">{t("file操作.deleteWarning")}</p>
          </Dialog描述>
          <DialogFooter>
            <Button variant="outline" onClick={on关闭删除}>
              {t("common.cancel")}
            </Button>
            <Button variant="destructive" onClick={() => fileTo删除 && on删除(fileTo删除.id)}>
              {t("common.delete")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
