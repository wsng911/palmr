import { useTranslations } from "next-intl";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { UsersTableProps } from "../types";
import { User操作Dropdown } from "./user-actions-dropdown";

export function UsersTable({ users, currentUser, on编辑, on删除, onToggle状态 }: UsersTableProps) {
  const t = useTranslations();
  const isCurrentUser = (userId: string) => currentUser?.id === userId;

  return (
    <div class名称="rounded-lg shadow-sm overflow-hidden border">
      <Table>
        <TableHeader>
          <TableRow class名称="border-b-0">
            <TableHead class名称="h-10 text-xs font-bold text-muted-foreground bg-muted/50 px-4">
              {t("users.table.user")}
            </TableHead>
            <TableHead class名称="h-10 text-xs font-bold text-muted-foreground bg-muted/50 px-4">
              {t("users.table.email")}
            </TableHead>
            <TableHead class名称="h-10 text-xs font-bold text-muted-foreground bg-muted/50 px-4">
              {t("users.table.status")}
            </TableHead>
            <TableHead class名称="h-10 text-xs font-bold text-muted-foreground bg-muted/50 px-4">
              {t("users.table.role")}
            </TableHead>
            <TableHead class名称="h-10 w-[70px] text-xs font-bold text-muted-foreground bg-muted/50 px-4">
              {t("users.table.actions")}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id} class名称="hover:bg-muted/50 transition-colors border-0">
              <TableCell class名称="h-12 px-4">
                <div class名称="flex items-center gap-3">
                  <Avatar class名称="h-12 w-12">
                    <AvatarImage src={user.image || ""} alt={user.username} />
                    <AvatarFallback class名称="bg-primary/10 text-primary font-bold text-xl">
                      {user.first名称[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p class名称="font-medium">{`${user.first名称} ${user.last名称}`}</p>
                    <p class名称="text-sm text-muted-foreground">{user.username}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell class名称="h-12 px-4">{user.email}</TableCell>
              <TableCell class名称="h-12 px-4">
                <Badge variant={user.isActive ? "default" : "destructive"}>
                  {user.isActive ? t("users.table.active") : t("users.table.inactive")}
                </Badge>
              </TableCell>
              <TableCell class名称="h-12 px-4">
                <Badge variant={user.isAdmin ? "destructive" : "secondary"}>
                  {user.isAdmin ? t("users.table.admin") : t("users.table.userr")}
                </Badge>
              </TableCell>
              <TableCell class名称="h-12 px-4">
                <User操作Dropdown
                  isCurrentUser={isCurrentUser(user.id)}
                  user={user}
                  on删除={on删除}
                  on编辑={on编辑}
                  onToggle状态={onToggle状态}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
