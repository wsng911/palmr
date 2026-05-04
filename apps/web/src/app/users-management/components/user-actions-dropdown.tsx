import { IconBan, IconCheck, IconDotsVertical, Icon编辑, IconTrash } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { User操作DropdownProps } from "../types";

export function User操作Dropdown({
  user,
  isCurrentUser,
  on编辑,
  on删除,
  onToggle状态,
}: User操作DropdownProps) {
  const t = useTranslations();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size="icon" variant="ghost" class名称={isCurrentUser ? "hidden" : ""} disabled={isCurrentUser}>
          <IconDotsVertical class名称="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onClick={() => on编辑(user)}>
          <Icon编辑 class名称="h-4 w-4" />
          {t("users.actions.edit")}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onToggle状态(user)}>
          {user.isActive ? <IconBan class名称="h-4 w-4" /> : <IconCheck class名称="h-4 w-4" />}
          {user.isActive ? t("users.actions.deactivate") : t("users.actions.activate")}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => on删除(user)} class名称="text-destructive">
          <IconTrash class名称="h-4 w-4" />
          {t("users.actions.delete")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
