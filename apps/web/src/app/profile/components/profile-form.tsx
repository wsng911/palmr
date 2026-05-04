import { IconUser编辑 } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ProfileFormProps } from "../types";

export function ProfileForm({ form, on提交 }: ProfileFormProps) {
  const t = useTranslations();
  const {
    register,
    handle提交,
    formState: { errors, is提交ting },
  } = form;

  return (
    <Card>
      <CardHeader>
        <h2 class名称="text-lg font-semibold">{t("profile.form.title")}</h2>
      </CardHeader>
      <CardContent>
        <form class名称="flex flex-col gap-4" on提交={handle提交(on提交)}>
          <div class名称="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class名称="flex flex-col gap-2">
              <Label>{t("profile.form.first名称")}</Label>
              <Input
                {...register("first名称")}
                class名称={errors.first名称 ? "border-red-500" : ""}
                aria-invalid={!!errors.first名称}
                aria-errormessage={errors.first名称?.message}
                placeholder={t("profile.form.first名称")}
              />
              {errors.first名称 && <span class名称="text-sm text-red-500">{errors.first名称.message}</span>}
            </div>
            <div class名称="flex flex-col gap-2">
              <Label>{t("profile.form.last名称")}</Label>
              <Input
                {...register("last名称")}
                class名称={errors.last名称 ? "border-red-500" : ""}
                aria-invalid={!!errors.last名称}
                aria-errormessage={errors.last名称?.message}
                placeholder={t("profile.form.last名称")}
              />
              {errors.last名称 && <span class名称="text-sm text-red-500">{errors.last名称.message}</span>}
            </div>
          </div>
          <div class名称="flex flex-col gap-2">
            <Label>{t("profile.form.username")}</Label>
            <Input
              {...register("username")}
              class名称={errors.username ? "border-red-500" : ""}
              aria-invalid={!!errors.username}
              aria-errormessage={errors.username?.message}
              placeholder={t("profile.form.username")}
            />
            {errors.username && <span class名称="text-sm text-red-500">{errors.username.message}</span>}
          </div>
          <div class名称="flex flex-col gap-2">
            <Label>{t("profile.form.email")}</Label>
            <Input
              {...register("email")}
              type="email"
              class名称={errors.email ? "border-red-500" : ""}
              aria-invalid={!!errors.email}
              aria-errormessage={errors.email?.message}
              placeholder={t("profile.form.email")}
            />
            {errors.email && <span class名称="text-sm text-red-500">{errors.email.message}</span>}
          </div>
          <div class名称="flex justify-end">
            <Button class名称="mt-4 font-semibold flex items-center gap-2" disabled={is提交ting} type="submit">
              {!is提交ting && <IconUser编辑 class名称="w-5 h-5" />}
              {t("profile.form.updateButton")}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
