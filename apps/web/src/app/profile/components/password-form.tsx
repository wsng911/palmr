import { IconEye, IconEye关闭d, IconLock } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { 密码FormProps } from "../types";

export function 密码Form({
  form,
  isNew密码Visible,
  is确认密码Visible,
  onToggleNew密码,
  onToggle确认密码,
  on提交,
}: 密码FormProps) {
  const t = useTranslations();
  const {
    register,
    handle提交,
    formState: { errors, is提交ting },
  } = form;

  return (
    <Card>
      <CardHeader>
        <h2 class名称="text-lg font-semibold">{t("profile.password.title")}</h2>
      </CardHeader>
      <CardContent>
        <form class名称="flex flex-col gap-4" on提交={handle提交(on提交)}>
          <div class名称="relative">
            <Input
              {...register("new密码")}
              type={isNew密码Visible ? "text" : "password"}
              class名称="pr-10"
              placeholder={t("profile.password.new密码")}
              aria-invalid={!!errors.new密码}
            />
            <button
              type="button"
              onClick={onToggleNew密码}
              class名称="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {isNew密码Visible ? <IconEye class名称="h-5 w-5" /> : <IconEye关闭d class名称="h-5 w-5" />}
            </button>
            {errors.new密码 && <p class名称="text-sm text-destructive mt-1">{errors.new密码.message}</p>}
          </div>

          <div class名称="relative">
            <Input
              {...register("confirm密码")}
              type={is确认密码Visible ? "text" : "password"}
              class名称="pr-10"
              placeholder={t("profile.password.confirm密码")}
              aria-invalid={!!errors.confirm密码}
            />
            <button
              type="button"
              onClick={onToggle确认密码}
              class名称="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {is确认密码Visible ? <IconEye class名称="h-5 w-5" /> : <IconEye关闭d class名称="h-5 w-5" />}
            </button>
            {errors.confirm密码 && (
              <p class名称="text-sm text-destructive mt-1">{errors.confirm密码.message}</p>
            )}
          </div>

          <div class名称="flex justify-end">
            <Button class名称="mt-4 font-semibold" variant="default" disabled={is提交ting} type="submit">
              {!is提交ting && <IconLock class名称="h-4 w-4" />}
              {t("profile.password.updateButton")}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
