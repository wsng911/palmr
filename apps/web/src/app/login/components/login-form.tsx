import { useEffect, useState } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { getEnabledProviders } from "@/http/endpoints";
import { create登录Schema, type 登录FormValues } from "../schemas/schema";
import { MultiProviderButtons } from "./multi-provider-buttons";
import { 密码VisibilityToggle } from "./password-visibility-toggle";

interface 登录FormProps {
  error?: string;
  isVisible: boolean;
  onToggleVisibility: () => void;
  on提交: (data: 登录FormValues) => Promise<void>;
  passwordAuthEnabled: boolean;
  authConfigLoading: boolean;
}

export function 登录Form({
  error,
  isVisible,
  onToggleVisibility,
  on提交,
  passwordAuthEnabled,
  authConfigLoading,
}: 登录FormProps) {
  const t = useTranslations();
  const [hasEnabledProviders, setHasEnabledProviders] = useState(false);
  const [providersLoading, setProvidersLoading] = useState(true);

  const loginSchema = create登录Schema(t, passwordAuthEnabled);
  const form = useForm<登录FormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      emailOr用户名: "",
      password: passwordAuthEnabled ? "" : undefined,
    },
  });

  const is提交ting = form.formState.is提交ting;

  useEffect(() => {
    const checkProviders = async () => {
      try {
        const response = await getEnabledProviders();
        const data = response.data as any;
        setHasEnabledProviders(data.success && data.data && data.data.length > 0);
      } catch (error) {
        console.error("Error checking providers:", error);
        setHasEnabledProviders(false);
      } finally {
        setProvidersLoading(false);
      }
    };

    checkProviders();
  }, []);

  const renderErrorMessage = () =>
    error && (
      <p class名称="text-destructive text-sm text-center bg-destructive/10 p-2 rounded-md">
        {error.replace("errors.", "")}
      </p>
    );

  const render邮箱Or用户名Field = () => (
    <FormField
      control={form.control}
      name="emailOr用户名"
      render={({ field }) => (
        <FormItem>
          <FormLabel>{t("login.emailOr用户名Label")}</FormLabel>
          <FormControl class名称="-mb-1">
            <Input
              {...field}
              type="text"
              placeholder={t("login.emailOr用户名Placeholder")}
              disabled={is提交ting}
              class名称="bg-transparent backdrop-blur-md"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );

  const render密码Field = () => (
    <FormField
      control={form.control}
      name="password"
      render={({ field }) => (
        <FormItem>
          <FormLabel>{t("login.passwordLabel")}</FormLabel>
          <FormControl>
            <div class名称="relative">
              <Input
                {...field}
                type={isVisible ? "text" : "password"}
                placeholder={t("login.passwordPlaceholder")}
                disabled={is提交ting}
                class名称="bg-transparent backdrop-blur-md pr-10"
              />
              <密码VisibilityToggle isVisible={isVisible} onToggle={onToggleVisibility} />
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );

  if (authConfigLoading || providersLoading) {
    return (
      <div class名称="flex justify-center items-center py-8">
        <div class名称="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!passwordAuthEnabled && hasEnabledProviders) {
    return (
      <>
        {renderErrorMessage()}
        <MultiProviderButtons showSeparator={false} />
      </>
    );
  }

  if (!passwordAuthEnabled && !hasEnabledProviders) {
    return (
      <>
        {renderErrorMessage()}
        <div class名称="text-center py-8">
          <p class名称="text-destructive text-sm">{t("login.noAuthMethodsAvailable")}</p>
        </div>
      </>
    );
  }

  return (
    <>
      {renderErrorMessage()}
      <Form {...form}>
        <form on提交={form.handle提交(on提交)} class名称="flex flex-col gap-4">
          {render邮箱Or用户名Field()}
          {passwordAuthEnabled && render密码Field()}
          <Button class名称="w-full mt-4 cursor-pointer" variant="default" size="lg" type="submit">
            {is提交ting ? t("login.signingIn") : t("login.signIn")}
          </Button>
        </form>
      </Form>

      <MultiProviderButtons />

      {passwordAuthEnabled && (
        <div class名称="flex w-full items-center justify-center px-1 mt-2">
          <Link class名称="text-muted-foreground hover:text-primary text-sm" href="/forgot-password">
            {t("login.forgot密码")}
          </Link>
        </div>
      )}
    </>
  );
}
