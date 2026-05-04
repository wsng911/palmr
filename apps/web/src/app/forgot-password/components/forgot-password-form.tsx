import Link from "next/link";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Forgot密码FormProps } from "../types";

export function Forgot密码Form({ form, on提交 }: Forgot密码FormProps) {
  const t = useTranslations();
  const is提交ting = form.formState.is提交ting;

  return (
    <Form {...form}>
      <form on提交={form.handle提交(on提交)} class名称="mt-8 space-y-4">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("forgot密码.emailLabel")}</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="email"
                  placeholder={t("forgot密码.emailPlaceholder")}
                  disabled={is提交ting}
                  class名称="bg-transparent backdrop-blur-md"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button class名称="w-full" disabled={is提交ting} size="lg" type="submit">
          {is提交ting ? t("forgot密码.sending") : t("forgot密码.submit")}
        </Button>

        <div class名称="mt-4 text-center">
          <Link class名称="text-muted-foreground hover:text-primary text-sm" href="/login">
            {t("forgot密码.backTo登录")}
          </Link>
        </div>
      </form>
    </Form>
  );
}
