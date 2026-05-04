import { Icon编辑, IconFolderPlus, IconTrash } from "@tabler/icons-react";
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
import { Textarea } from "@/components/ui/textarea";

interface FolderTo编辑 {
  id: string;
  name: string;
  description?: string | null;
}

interface FolderTo删除 {
  id: string;
  name: string;
}

interface Folder操作ModalsProps {
  folderTo创建: boolean;
  on创建Folder: (name: string, description?: string) => Promise<void>;
  on关闭创建: () => void;

  folderTo编辑: FolderTo编辑 | null;
  on编辑Folder: (folderId: string, new名称: string, description?: string) => Promise<void>;
  on关闭编辑: () => void;

  folderTo删除: FolderTo删除 | null;
  on删除Folder: (folderId: string) => Promise<void>;
  on关闭删除: () => void;
}

export function Folder操作Modals({
  folderTo创建,
  on创建Folder,
  on关闭创建,
  folderTo编辑,
  on编辑Folder,
  on关闭编辑,
  folderTo删除,
  on删除Folder,
  on关闭删除,
}: Folder操作ModalsProps) {
  const t = useTranslations();

  return (
    <>
      <Dialog open={folderTo创建} onOpenChange={() => on关闭创建()}>
        <DialogContent class名称="sm:max-w-md">
          <DialogHeader>
            <DialogTitle class名称="flex items-center gap-2">
              <IconFolderPlus size={20} />
              {t("folder操作.createFolder")}
            </DialogTitle>
          </DialogHeader>
          <div class名称="flex flex-col gap-4">
            <Input
              placeholder={t("folder操作.folder名称Placeholder")}
              onKeyUp={(e) => {
                if (e.key === "Enter") {
                  const nameInput = e.currentTarget;
                  const descInput = document.querySelector(
                    `textarea[placeholder="${t("folder操作.folder描述Placeholder")}"]`
                  ) as HTMLTextAreaElement;

                  if (nameInput.value.trim()) {
                    on创建Folder(nameInput.value.trim(), descInput?.value.trim() || undefined);
                  }
                }
              }}
            />
            <Textarea placeholder={t("folder操作.folder描述Placeholder")} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={on关闭创建}>
              {t("common.cancel")}
            </Button>
            <Button
              onClick={() => {
                const nameInput = document.querySelector(
                  `input[placeholder="${t("folder操作.folder名称Placeholder")}"]`
                ) as HTMLInputElement;
                const descInput = document.querySelector(
                  `textarea[placeholder="${t("folder操作.folder描述Placeholder")}"]`
                ) as HTMLTextAreaElement;

                if (nameInput && nameInput.value.trim()) {
                  on创建Folder(nameInput.value.trim(), descInput?.value.trim() || undefined);
                }
              }}
            >
              {t("folder操作.createFolder")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!folderTo编辑} onOpenChange={() => on关闭编辑()}>
        <DialogContent class名称="sm:max-w-md">
          <DialogHeader>
            <DialogTitle class名称="flex items-center gap-2">
              <Icon编辑 size={20} />
              {t("folder操作.editFolder")}
            </DialogTitle>
          </DialogHeader>
          {folderTo编辑 && (
            <div class名称="flex flex-col gap-4">
              <Input
                defaultValue={folderTo编辑.name}
                placeholder={t("folder操作.folder名称Placeholder")}
                onKeyUp={(e) => {
                  if (e.key === "Enter" && folderTo编辑) {
                    const nameInput = e.currentTarget;
                    const descInput = document.querySelector(
                      `textarea[placeholder="${t("folder操作.folder描述Placeholder")}"]`
                    ) as HTMLTextAreaElement;

                    if (nameInput.value.trim()) {
                      on编辑Folder(folderTo编辑.id, nameInput.value.trim(), descInput?.value.trim() || undefined);
                    }
                  }
                }}
              />
              <Textarea
                defaultValue={folderTo编辑.description || ""}
                placeholder={t("folder操作.folder描述Placeholder")}
              />
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={on关闭编辑}>
              {t("common.cancel")}
            </Button>
            <Button
              onClick={() => {
                const nameInput = document.querySelector(
                  `input[placeholder="${t("folder操作.folder名称Placeholder")}"]`
                ) as HTMLInputElement;
                const descInput = document.querySelector(
                  `textarea[placeholder="${t("folder操作.folder描述Placeholder")}"]`
                ) as HTMLTextAreaElement;

                if (folderTo编辑 && nameInput && nameInput.value.trim()) {
                  on编辑Folder(folderTo编辑.id, nameInput.value.trim(), descInput?.value.trim() || undefined);
                }
              }}
            >
              {t("common.save")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!folderTo删除} onOpenChange={() => on关闭删除()}>
        <DialogContent class名称="sm:max-w-md">
          <DialogHeader>
            <DialogTitle class名称="flex items-center gap-2">
              <IconTrash size={20} />
              {t("folder操作.deleteFolder")}
            </DialogTitle>
          </DialogHeader>
          <Dialog描述>
            <p class名称="text-base font-semibold mb-2 text-foreground">{t("folder操作.delete确认ation")}</p>
            <p>
              {(folderTo删除?.name &&
                (folderTo删除.name.length > 50
                  ? folderTo删除.name.substring(0, 50) + "..."
                  : folderTo删除.name)) ||
                ""}
            </p>
            <p class名称="text-sm mt-2 text-amber-500">{t("folder操作.deleteWarning")}</p>
          </Dialog描述>
          <DialogFooter>
            <Button variant="outline" onClick={on关闭删除}>
              {t("common.cancel")}
            </Button>
            <Button variant="destructive" onClick={() => folderTo删除 && on删除Folder(folderTo删除.id)}>
              {t("common.delete")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
