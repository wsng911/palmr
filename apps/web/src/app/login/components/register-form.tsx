"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useAppInfo } from "@/contexts/app-info-context";
import { registerUser, updateConfig } from "@/http/endpoints";
import { MultiProviderButtons } from "./multi-provider-buttons";
import { 密码VisibilityToggle } from "./password-visibility-toggle";

interface RegisterFormProps {
  isVisible: boolean;
  onToggleVisibility: () => void;
}

export function RegisterForm({ isVisible, onToggleVisibility }: RegisterFormProps) {
  const t = useTranslations();
  const { refreshAppInfo } = useAppInfo();
  const [error, setError] = useState<string | null>(null);

  const registerSchema = z.object({
    first名称: z.string().min(1, t("register.validation.first名称Required")),
    last名称: z.string().min(1, t("register.validation.last名称Required")),
    username: z.string().min(3, t("register.validation.usernameMinLength")),
    email: z.string().email(t("register.validation.invalid邮箱")),
    password: z.string().min(8, t("register.validation.passwordMinLength")),
  });

  const form = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      first名称: "",
      last名称: "",
      username: "",
      email: "",
      password: "",
    },
  });

  const on提交 = async (data: z.infer<typeof registerSchema>) => {
    setError(null);
    try {
      await registerUser({
        ...data,
      });

      await updateConfig("firstUserAccess", {
        value: "false",
      });

      await refreshAppInfo();
      toast.success(t("register.validation.success"));
    } catch {
      setError(t("register.validation.error"));
      toast.error(t("register.validation.error"));
    }
  };

  const renderErrorMessage = () => (
    <p class名称="text-destructive text-sm text-center bg-destructive/10 p-2 rounded-md">{error}</p>
  );

  const renderForm = () => (
    <Form {...form}>
      <form on提交={form.handle提交(on提交)} class名称="flex flex-col gap-4">
        <FormField
          control={form.control}
          name="first名称"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("register.labels.first名称")}</FormLabel>
              <FormControl class名称="-mb-1">
                <Input
                  {...field}
                  placeholder={t("register.labels.first名称")}
                  disabled={form.formState.is提交ting}
                  class名称="bg-transparent backdrop-blur-md"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="last名称"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("register.labels.last名称")}</FormLabel>
              <FormControl class名称="-mb-1">
                <Input
                  {...field}
                  placeholder={t("register.labels.last名称")}
                  disabled={form.formState.is提交ting}
                  class名称="bg-transparent backdrop-blur-md"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("register.labels.username")}</FormLabel>
              <FormControl class名称="-mb-1">
                <Input
                  {...field}
                  placeholder={t("register.labels.username")}
                  disabled={form.formState.is提交ting}
                  class名称="bg-transparent backdrop-blur-md"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("register.labels.email")}</FormLabel>
              <FormControl class名称="-mb-1">
                <Input
                  {...field}
                  type="email"
                  placeholder={t("register.labels.email")}
                  disabled={form.formState.is提交ting}
                  class名称="bg-transparent backdrop-blur-md"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("register.labels.password")}</FormLabel>
              <FormControl>
                <div class名称="relative">
                  <Input
                    {...field}
                    type={isVisible ? "text" : "password"}
                    placeholder={t("register.labels.password")}
                    disabled={form.formState.is提交ting}
                    class名称="bg-transparent backdrop-blur-md pr-10"
                  />
                  <密码VisibilityToggle isVisible={isVisible} onToggle={onToggleVisibility} />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button class名称="w-full mt-4 cursor-pointer" variant="default" size="lg" type="submit">
          {form.formState.is提交ting ? t("register.buttons.creating") : t("register.buttons.createAdmin")}
        </Button>
      </form>
    </Form>
  );

  return (
    <>
      {error && renderErrorMessage()}
      {renderForm()}
      <MultiProviderButtons />
    </>
  );
}
