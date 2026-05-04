import Link from "next/link";
import { IconEye, IconEyeOff } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Reset密码FormProps } from "../types";

export function Reset密码Form({
  form,
  is密码Visible,
  is确认密码Visible,
  onToggle密码,
  onToggle确认密码,
  on提交,
}: Reset密码FormProps) {
  const t = useTranslations();
  const is提交ting = form.formState.is提交ting;

  return (
    <Form {...form}>
      <form on提交={form.handle提交(on提交)} class名称="mt-8 space-y-4">
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("reset密码.form.new密码")}</FormLabel>
              <FormControl>
                <div class名称="relative">
                  <Input
                    {...field}
                    type={is密码Visible ? "text" : "password"}
                    placeholder={t("reset密码.form.new密码Placeholder")}
                    disabled={is提交ting}
                    class名称="bg-transparent backdrop-blur-md pr-10"
                  />
                  <button
                    type="button"
                    onClick={onToggle密码}
                    class名称="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {is密码Visible ? <IconEye size={20} /> : <IconEyeOff size={20} />}
                  </button>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="confirm密码"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("reset密码.form.confirm密码")}</FormLabel>
              <FormControl>
                <div class名称="relative">
                  <Input
                    {...field}
                    type={is确认密码Visible ? "text" : "password"}
                    placeholder={t("reset密码.form.confirm密码Placeholder")}
                    disabled={is提交ting}
                    class名称="bg-transparent backdrop-blur-md pr-10"
                  />
                  <button
                    type="button"
                    onClick={onToggle确认密码}
                    class名称="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {is确认密码Visible ? <IconEye size={20} /> : <IconEyeOff size={20} />}
                  </button>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button class名称="w-full" disabled={is提交ting} size="lg" type="submit">
          {is提交ting ? t("reset密码.form.resetting") : t("reset密码.form.submit")}
        </Button>

        <div class名称="mt-4 text-center">
          <Link class名称="text-muted-foreground hover:text-primary text-sm" href="/login">
            {t("reset密码.form.backTo登录")}
          </Link>
        </div>
      </form>
    </Form>
  );
}
