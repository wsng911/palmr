import { useEffect, useRef, useState } from "react";
import {
  IconCheck,
  IconChevronDown,
  Icon复制,
  IconDotsVertical,
  Icon下载,
  Icon编辑,
  IconEye,
  IconFolder,
  IconLink,
  IconLock,
  IconLockOpen,
  IconMail,
  IconQrcode,
  IconTrash,
  IconUsers,
  IconX,
} from "@tabler/icons-react";
import { format } from "date-fns";
import { useTranslations } from "next-intl";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { use分享Context } from "../../contexts/share-context";

export interface 分享sTableProps {
  shares: any[];
  on删除: (share: any) => void;
  on编辑: (share: any) => void;
  onUpdate名称: (shareId: string, new名称: string) => void;
  onUpdate描述: (shareId: string, new描述: string) => void;
  onUpdateSecurity?: (share: any) => void;
  onUpdateExpiration?: (share: any) => void;
  onManageFiles: (share: any) => void;
  onManageRecipients: (share: any) => void;
  onViewDetails: (share: any) => void;
  onGenerateLink: (share: any) => void;
  on复制Link: (share: any) => void;
  onNotifyRecipients: (share: any) => void;
  onViewQrCode?: (share: any) => void;
  on下载分享Files?: (share: any) => void;
  onBulk删除?: (shares: any[]) => void;
  onBulk下载?: (shares: any[]) => void;
  setClearSelectionCallback?: (callback: () => void) => void;
}

export function 分享sTable({
  shares,
  on删除,
  on编辑,
  onUpdate名称,
  onUpdate描述,
  onUpdateSecurity,
  onUpdateExpiration,
  onManageFiles,
  onManageRecipients,
  onViewDetails,
  onGenerateLink,
  on复制Link,
  onNotifyRecipients,
  onViewQrCode,
  on下载分享Files,
  onBulk删除,
  onBulk下载,
  setClearSelectionCallback,
}: 分享sTableProps) {
  const t = useTranslations();
  const { smtpEnabled } = use分享Context();
  const [editingField, set编辑ingField] = useState<{ shareId: string; field: "name" | "description" } | null>(null);
  const [editValue, set编辑Value] = useState("");
  const [hoveredField, setHoveredField] = useState<{
    shareId: string;
    field: "name" | "description" | "security" | "expiration" | "files" | "recipients";
  } | null>(null);
  const [pendingChanges, setPendingChanges] = useState<{ [shareId: string]: { name?: string; description?: string } }>(
    {}
  );
  const [selected分享s, setSelected分享s] = useState<Set<string>>(new Set());
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editingField && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editingField]);

  useEffect(() => {
    setPendingChanges({});
  }, [shares]);

  useEffect(() => {
    setSelected分享s(new Set());
  }, [shares]);

  useEffect(() => {
    const clearSelection = () => setSelected分享s(new Set());
    setClearSelectionCallback?.(clearSelection);
  }, [setClearSelectionCallback]);

  const start编辑 = (shareId: string, field: "name" | "description", currentValue: string) => {
    set编辑ingField({ shareId, field });
    set编辑Value(currentValue || "");
  };

  const save编辑 = () => {
    if (!editingField) return;

    const { shareId, field } = editingField;

    setPendingChanges((prev) => ({
      ...prev,
      [shareId]: { ...prev[shareId], [field]: editValue },
    }));

    if (field === "name") {
      onUpdate名称(shareId, editValue);
    } else {
      onUpdate描述(shareId, editValue);
    }

    set编辑ingField(null);
    set编辑Value("");
  };

  const cancel编辑 = () => {
    set编辑ingField(null);
    set编辑Value("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      save编辑();
    } else if (e.key === "Escape") {
      cancel编辑();
    }
  };

  const getDisplayValue = (share: any, field: "name" | "description") => {
    const pendingChange = pendingChanges[share.id];
    if (pendingChange && pendingChange[field] !== undefined) {
      return pendingChange[field];
    }
    return field === "name" ? share.name : share.description;
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelected分享s(new Set(shares.map((share) => share.id)));
    } else {
      setSelected分享s(new Set());
    }
  };

  const handleSelect分享 = (shareId: string, checked: boolean) => {
    const newSelected = new Set(selected分享s);
    if (checked) {
      newSelected.add(shareId);
    } else {
      newSelected.delete(shareId);
    }
    setSelected分享s(newSelected);
  };

  const getSelected分享s = () => {
    return shares.filter((share) => selected分享s.has(share.id));
  };

  const isAllSelected = shares.length > 0 && selected分享s.size === shares.length;

  const handleBulk删除 = () => {
    const selected分享Objects = getSelected分享s();

    if (selected分享Objects.length === 0) return;

    if (onBulk删除) {
      onBulk删除(selected分享Objects);
    }
  };

  const handleBulk下载 = () => {
    const selected分享Objects = getSelected分享s();

    if (selected分享Objects.length === 0) return;

    if (onBulk下载) {
      onBulk下载(selected分享Objects);
    }
  };

  const showBulk操作 = selected分享s.size > 0 && (onBulk删除 || onBulk下载);

  return (
    <div class名称="space-y-4">
      {showBulk操作 && (
        <div class名称="flex items-center justify-between p-4 bg-muted/30 border rounded-lg">
          <div class名称="flex items-center gap-3">
            <span class名称="text-sm font-medium text-foreground">
              {t("sharesTable.bulk操作.selected", { count: selected分享s.size })}
            </span>
          </div>
          <div class名称="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="default" size="sm" class名称="gap-2">
                  {t("sharesTable.bulk操作.actions")}
                  <IconChevronDown class名称="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" class名称="w-[200px]">
                {onBulk下载 && (
                  <DropdownMenuItem class名称="cursor-pointer py-2" onClick={handleBulk下载}>
                    <Icon下载 class名称="h-4 w-4" />
                    {t("sharesTable.bulk操作.download")}
                  </DropdownMenuItem>
                )}
                {onBulk删除 && (
                  <DropdownMenuItem
                    onClick={handleBulk删除}
                    class名称="cursor-pointer py-2 text-destructive focus:text-destructive"
                  >
                    <IconTrash class名称="h-4 w-4" />
                    {t("sharesTable.bulk操作.delete")}
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
            <Button variant="outline" size="sm" onClick={() => setSelected分享s(new Set())}>
              {t("common.cancel")}
            </Button>
          </div>
        </div>
      )}

      <div class名称="rounded-lg shadow-sm overflow-hidden border">
        <Table>
          <TableHeader>
            <TableRow class名称="border-b-0">
              <TableHead class名称="h-10 w-[50px] text-xs font-bold text-muted-foreground bg-muted/50 px-4 rounded-tl-lg">
                <Checkbox
                  checked={isAllSelected}
                  onCheckedChange={handleSelectAll}
                  aria-label={t("sharesTable.selectAll")}
                />
              </TableHead>
              <TableHead class名称="h-10 text-xs font-bold text-muted-foreground bg-muted/50 px-4">
                {t("sharesTable.columns.name")}
              </TableHead>
              <TableHead class名称="h-10 text-xs font-bold text-muted-foreground bg-muted/50 px-4">
                {t("sharesTable.columns.description")}
              </TableHead>
              <TableHead class名称="h-10 text-xs font-bold text-muted-foreground bg-muted/50 px-4">
                {t("sharesTable.columns.createdAt")}
              </TableHead>
              <TableHead class名称="h-10 text-xs font-bold text-muted-foreground bg-muted/50 px-4">
                {t("sharesTable.columns.expiresAt")}
              </TableHead>
              <TableHead class名称="h-10 text-xs font-bold text-muted-foreground bg-muted/50 px-4">
                {t("sharesTable.columns.status")}
              </TableHead>
              <TableHead class名称="h-10 text-xs font-bold text-muted-foreground bg-muted/50 px-4">
                {t("sharesTable.columns.security")}
              </TableHead>
              <TableHead class名称="h-10 text-xs font-bold text-muted-foreground bg-muted/50 px-4">
                {t("sharesTable.columns.files")}
              </TableHead>
              <TableHead class名称="h-10 text-xs font-bold text-muted-foreground bg-muted/50 px-4">
                {t("sharesTable.columns.recipients")}
              </TableHead>
              <TableHead class名称="h-10 w-[70px] text-xs font-bold text-muted-foreground bg-muted/50 px-4 rounded-tr-lg">
                {t("sharesTable.columns.actions")}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {shares.map((share) => {
              const is编辑ing名称 = editingField?.shareId === share.id && editingField?.field === "name";
              const is编辑ing描述 = editingField?.shareId === share.id && editingField?.field === "description";
              const isHovering名称 = hoveredField?.shareId === share.id && hoveredField?.field === "name";
              const isHovering描述 = hoveredField?.shareId === share.id && hoveredField?.field === "description";
              const isHoveringSecurity = hoveredField?.shareId === share.id && hoveredField?.field === "security";
              const isHoveringExpiration = hoveredField?.shareId === share.id && hoveredField?.field === "expiration";
              const isHoveringFiles = hoveredField?.shareId === share.id && hoveredField?.field === "files";
              const isHoveringRecipients = hoveredField?.shareId === share.id && hoveredField?.field === "recipients";
              const isSelected = selected分享s.has(share.id);
              const display名称 = getDisplayValue(share, "name");
              const display描述 = getDisplayValue(share, "description");

              return (
                <TableRow key={share.id} class名称="hover:bg-muted/50 transition-colors border-0">
                  <TableCell class名称="h-12 px-4 border-0">
                    <Checkbox
                      checked={isSelected}
                      onCheckedChange={(checked: boolean) => handleSelect分享(share.id, checked)}
                      aria-label={t("sharesTable.select分享", { share名称: share.name })}
                    />
                  </TableCell>
                  <TableCell class名称="h-12 px-4 border-0">
                    <div
                      class名称="flex items-center gap-1 min-w-0"
                      onMouseEnter={() => setHoveredField({ shareId: share.id, field: "name" })}
                      onMouseLeave={() => setHoveredField(null)}
                    >
                      {is编辑ing名称 ? (
                        <div class名称="flex items-center gap-1 flex-1">
                          <Input
                            ref={inputRef}
                            value={editValue}
                            onChange={(e) => set编辑Value(e.target.value)}
                            onKeyDown={handleKeyDown}
                            class名称="h-8 text-sm font-medium min-w-[200px]"
                            onClick={(e) => e.stopPropagation()}
                          />
                          <Button
                            size="icon"
                            variant="ghost"
                            class名称="h-8 w-8 text-green-600 hover:text-green-700 flex-shrink-0"
                            onClick={(e) => {
                              e.stopPropagation();
                              save编辑();
                            }}
                          >
                            <IconCheck class名称="h-4 w-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            class名称="h-8 w-8 text-red-600 hover:text-red-700 flex-shrink-0"
                            onClick={(e) => {
                              e.stopPropagation();
                              cancel编辑();
                            }}
                          >
                            <IconX class名称="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <div class名称="flex items-center gap-1 flex-1 min-w-0">
                          <span class名称="truncate max-w-[120px] font-medium" title={display名称}>
                            {display名称}
                          </span>
                          <div class名称="w-6 flex justify-center flex-shrink-0">
                            {isHovering名称 && (
                              <Button
                                size="icon"
                                variant="ghost"
                                class名称="h-6 w-6 text-muted-foreground hover:text-foreground hidden sm:block"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  start编辑(share.id, "name", display名称);
                                }}
                              >
                                <Icon编辑 class名称="h-3 w-3" />
                              </Button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell class名称="h-12 px-4">
                    <div
                      class名称="flex items-center gap-1 min-w-0"
                      onMouseEnter={() => setHoveredField({ shareId: share.id, field: "description" })}
                      onMouseLeave={() => setHoveredField(null)}
                    >
                      {is编辑ing描述 ? (
                        <div class名称="flex items-center gap-1 flex-1">
                          <Input
                            ref={inputRef}
                            value={editValue}
                            onChange={(e) => set编辑Value(e.target.value)}
                            onKeyDown={handleKeyDown}
                            class名称="h-8 text-sm min-w-[250px]"
                            placeholder={t("share操作.add描述Placeholder")}
                            onClick={(e) => e.stopPropagation()}
                          />
                          <Button
                            size="icon"
                            variant="ghost"
                            class名称="h-8 w-8 text-green-600 hover:text-green-700 flex-shrink-0"
                            onClick={(e) => {
                              e.stopPropagation();
                              save编辑();
                            }}
                          >
                            <IconCheck class名称="h-4 w-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            class名称="h-8 w-8 text-red-600 hover:text-red-700 flex-shrink-0"
                            onClick={(e) => {
                              e.stopPropagation();
                              cancel编辑();
                            }}
                          >
                            <IconX class名称="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <div class名称="flex items-center gap-1 flex-1 min-w-0">
                          <span
                            class名称="text-muted-foreground truncate max-w-[100px]"
                            title={display描述 || "-"}
                          >
                            {display描述 || "-"}
                          </span>
                          <div class名称="w-6 flex justify-center flex-shrink-0">
                            {isHovering描述 && (
                              <Button
                                size="icon"
                                variant="ghost"
                                class名称="h-6 w-6 text-muted-foreground hover:text-foreground hidden sm:block"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  start编辑(share.id, "description", display描述 || "");
                                }}
                              >
                                <Icon编辑 class名称="h-3 w-3" />
                              </Button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell class名称="h-12 px-4">{format(new Date(share.createdAt), "MM/dd/yyyy HH:mm")}</TableCell>
                  <TableCell class名称="h-12 px-4">
                    <div
                      class名称="flex items-center gap-1 min-w-0"
                      onMouseEnter={() => setHoveredField({ shareId: share.id, field: "expiration" })}
                      onMouseLeave={() => setHoveredField(null)}
                    >
                      <span class名称="text-sm">
                        {share.expiration
                          ? format(new Date(share.expiration), "MM/dd/yyyy HH:mm")
                          : t("sharesTable.never")}
                      </span>
                      <div class名称="w-6 flex justify-center flex-shrink-0">
                        {isHoveringExpiration && onUpdateExpiration && (
                          <Button
                            size="icon"
                            variant="ghost"
                            class名称="h-6 w-6 text-muted-foreground hover:text-foreground hidden sm:block"
                            onClick={(e) => {
                              e.stopPropagation();
                              onUpdateExpiration(share);
                            }}
                          >
                            <Icon编辑 class名称="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell class名称="h-12 px-4">
                    <Badge
                      variant="secondary"
                      class名称={
                        !share.expiration || new Date(share.expiration) > new Date()
                          ? "bg-green-500/20 hover:bg-green-500/30 text-green-500"
                          : "bg-red-500/20 hover:bg-red-500/30 text-red-500"
                      }
                    >
                      {!share.expiration
                        ? t("sharesTable.status.neverExpires")
                        : new Date(share.expiration) > new Date()
                          ? t("sharesTable.status.active")
                          : t("sharesTable.status.expired")}
                    </Badge>
                  </TableCell>
                  <TableCell class名称="h-12 px-4">
                    <div
                      class名称="flex items-center gap-1 min-w-0"
                      onMouseEnter={() => setHoveredField({ shareId: share.id, field: "security" })}
                      onMouseLeave={() => setHoveredField(null)}
                    >
                      <Badge
                        variant="secondary"
                        class名称={`flex items-center gap-1 ${
                          share.security.has密码
                            ? "bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-500"
                            : "bg-green-500/20 hover:bg-green-500/30 text-green-500"
                        }`}
                      >
                        {share.security.has密码 ? (
                          <IconLock class名称="h-4 w-4" />
                        ) : (
                          <IconLockOpen class名称="h-4 w-4" />
                        )}
                        {share.security.has密码
                          ? t("sharesTable.security.protected")
                          : t("sharesTable.security.public")}
                      </Badge>
                      <div class名称="w-6 flex justify-center flex-shrink-0">
                        {isHoveringSecurity && onUpdateSecurity && (
                          <Button
                            size="icon"
                            variant="ghost"
                            class名称="h-6 w-6 text-muted-foreground hover:text-foreground hidden sm:block"
                            onClick={(e) => {
                              e.stopPropagation();
                              onUpdateSecurity(share);
                            }}
                          >
                            <Icon编辑 class名称="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell class名称="h-12 px-4">
                    <div
                      class名称="flex items-center gap-1 min-w-0"
                      onMouseEnter={() => setHoveredField({ shareId: share.id, field: "files" })}
                      onMouseLeave={() => setHoveredField(null)}
                    >
                      <span class名称="text-sm">
                        {share.files?.length || 0} {t("sharesTable.filesCount")} • {share.folders?.length || 0}{" "}
                        {t("sharesTable.folderCount")}
                      </span>
                      <div class名称="w-6 flex justify-center flex-shrink-0">
                        {isHoveringFiles && onManageFiles && (
                          <Button
                            size="icon"
                            variant="ghost"
                            class名称="h-6 w-6 text-muted-foreground hover:text-foreground hidden sm:block"
                            onClick={(e) => {
                              e.stopPropagation();
                              onManageFiles(share);
                            }}
                          >
                            <Icon编辑 class名称="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell class名称="h-12 px-4">
                    <div
                      class名称="flex items-center gap-1 min-w-0"
                      onMouseEnter={() => setHoveredField({ shareId: share.id, field: "recipients" })}
                      onMouseLeave={() => setHoveredField(null)}
                    >
                      <span class名称="text-sm">
                        {share.recipients?.length || 0} {t("sharesTable.recipientsCount")}
                      </span>
                      <div class名称="w-6 flex justify-center flex-shrink-0">
                        {isHoveringRecipients && onManageRecipients && (
                          <Button
                            size="icon"
                            variant="ghost"
                            class名称="h-6 w-6 text-muted-foreground hover:text-foreground hidden sm:block"
                            onClick={(e) => {
                              e.stopPropagation();
                              onManageRecipients(share);
                            }}
                          >
                            <Icon编辑 class名称="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell class名称="h-12 px-4 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" class名称="h-8 w-8 hover:bg-muted cursor-pointer">
                          <IconDotsVertical class名称="h-4 w-4" />
                          <span class名称="sr-only">{t("sharesTable.actions.menu")}</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" class名称="w-[200px]">
                        <DropdownMenuItem class名称="cursor-pointer py-2" onClick={() => on编辑(share)}>
                          <Icon编辑 class名称="h-4 w-4" />
                          {t("sharesTable.actions.edit")}
                        </DropdownMenuItem>
                        <DropdownMenuItem class名称="cursor-pointer py-2" onClick={() => onManageFiles(share)}>
                          <IconFolder class名称="h-4 w-4" />
                          {t("sharesTable.actions.manageFiles")}
                        </DropdownMenuItem>
                        <DropdownMenuItem class名称="cursor-pointer py-2" onClick={() => onManageRecipients(share)}>
                          <IconUsers class名称="h-4 w-4" />
                          {t("sharesTable.actions.manageRecipients")}
                        </DropdownMenuItem>
                        <DropdownMenuItem class名称="cursor-pointer py-2" onClick={() => onViewDetails(share)}>
                          <IconEye class名称="h-4 w-4" />
                          {t("sharesTable.actions.viewDetails")}
                        </DropdownMenuItem>
                        <DropdownMenuItem class名称="cursor-pointer py-2" onClick={() => onGenerateLink(share)}>
                          <IconLink class名称="h-4 w-4" />
                          {share.alias ? t("sharesTable.actions.editLink") : t("sharesTable.actions.generateLink")}
                        </DropdownMenuItem>
                        {share.alias && (
                          <DropdownMenuItem class名称="cursor-pointer py-2" onClick={() => on复制Link(share)}>
                            <Icon复制 class名称="h-4 w-4" />
                            {t("sharesTable.actions.copyLink")}
                          </DropdownMenuItem>
                        )}
                        {share.alias && onViewQrCode && (
                          <DropdownMenuItem class名称="cursor-pointer py-2" onClick={() => onViewQrCode(share)}>
                            <IconQrcode class名称="h-4 w-4" />
                            {t("sharesTable.actions.viewQrCode", { defaultValue: "View QR Code" })}
                          </DropdownMenuItem>
                        )}
                        {share.recipients?.length > 0 && share.alias && smtpEnabled === "true" && (
                          <DropdownMenuItem class名称="cursor-pointer py-2" onClick={() => onNotifyRecipients(share)}>
                            <IconMail class名称="h-4 w-4" />
                            {t("sharesTable.actions.notifyRecipients")}
                          </DropdownMenuItem>
                        )}
                        {on下载分享Files && share.files && share.files.length > 0 && (
                          <DropdownMenuItem
                            class名称="cursor-pointer py-2"
                            onClick={() => {
                              on下载分享Files(share);
                            }}
                          >
                            <Icon下载 class名称="h-4 w-4" />
                            {t("sharesTable.actions.download分享Files")}
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem
                          onClick={() => on删除(share)}
                          class名称="cursor-pointer py-2 text-destructive focus:text-destructive"
                        >
                          <IconTrash class名称="h-4 w-4" />
                          {t("sharesTable.actions.delete")}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
