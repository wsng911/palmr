import Link from "next/link";
import { IconLayout仪表盘, IconLink, IconUserPlus, IconUsers } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { UsersHeaderProps } from "../types";

export function UsersHeader({ on创建User, onGenerateInvite }: UsersHeaderProps) {
  const t = useTranslations();

  return (
    <div class名称="flex flex-col gap-4">
      <div class名称="flex flex-row items-center justify-between">
        <div class名称="flex items-center gap-2">
          <IconUsers class名称="text-2xl" />
          <h1 class名称="text-2xl font-bold">{t("users.header.title")}</h1>
        </div>
        <div class名称="flex gap-2">
          <Button variant="outline" class名称="font-semibold" onClick={onGenerateInvite}>
            <IconLink size={18} />
            {t("users.invite.button")}
          </Button>
          <Button class名称="font-semibold" onClick={on创建User}>
            <IconUserPlus size={18} />
            {t("users.header.addUser")}
          </Button>
        </div>
      </div>
      <Separator />
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/dashboard" class名称="flex items-center">
                <IconLayout仪表盘 size={20} class名称="mr-2" />
                {t("common.dashboard")}
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <span class名称="flex items-center gap-2">
              <IconUsers size={20} /> {t("users.header.management")}
            </span>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}
