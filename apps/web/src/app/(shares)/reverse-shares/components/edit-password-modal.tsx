"use client";

import { useState } from "react";
import { IconEye, IconEyeOff, IconLock, IconLockOpen } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  Dialog描述,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Form, FormControl, Form描述, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Reverse分享 } from "../hooks/use-reverse-shares";

interface 编辑密码FormData {
  has密码: boolean;
  password: string;
}

interface 编辑密码ModalProps {
  reverse分享: Reverse分享 | null;
  isOpen: boolean;
  on关闭: () => void;
  onUpdate密码: (id: string, data: { has密码: boolean; password?: string }) => Promise<void>;
  isUpdating?: boolean;
}

export function 编辑密码Modal({
  reverse分享,
  isOpen,
  on关闭,
  onUpdate密码,
  isUpdating = false,
}: 编辑密码ModalProps) {
  const t = useTranslations();
  const [show密码, setShow密码] = useState(false);

  const form = useForm<编辑密码FormData>({
    defaultValues: {
      has密码: reverse分享?.has密码 || false,
      password: "",
    },
  });

  const has密码 = form.watch("has密码");

  const on提交 = async (data: 编辑密码FormData) => {
    if (!reverse分享) return;

    if (data.has密码) {
      if (!data.password) {
        form.setError("password", { message: t("validation.passwordRequired") });
        return;
      }
      if (data.password.length < 4) {
        form.setError("password", { message: t("validation.passwordMinLength") });
        return;
      }
    }

    try {
      await onUpdate密码(reverse分享.id, {
        has密码: data.has密码,
        password: data.has密码 ? data.password : undefined,
      });

      toast.success(
        data.has密码
          ? t("reverse分享s.messages.passwordProtectionEnabled")
          : t("reverse分享s.messages.passwordProtectionDisabled")
      );

      on关闭();
      form.reset();
    } catch (error) {
      console.error("Failed to update password:", error);
      toast.error(t("reverse分享s.errors.passwordUpdateFailed"));
    }
  };

  const handle关闭 = () => {
    on关闭();
    form.reset({
      has密码: reverse分享?.has密码 || false,
      password: "",
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={handle关闭}>
      <DialogContent class名称="sm:max-w-[450px]">
        <DialogHeader>
          <DialogTitle class名称="flex items-center gap-2">
            <IconLock size={20} />
            {t("reverse分享s.modals.password.title")}
          </DialogTitle>
          <Dialog描述>{t("reverse分享s.modals.password.description")}</Dialog描述>
        </DialogHeader>

        <Form {...form}>
          <form on提交={form.handle提交(on提交)} class名称="space-y-4">
            {/* Toggle Proteção */}
            <FormField
              control={form.control}
              name="has密码"
              render={({ field }) => (
                <FormItem class名称="flex items-center justify-between rounded-lg border p-4">
                  <div class名称="space-y-0.5">
                    <FormLabel class名称="flex items-center gap-2">
                      {field.value ? (
                        <IconLock class名称="h-4 w-4 text-yellow-600" />
                      ) : (
                        <IconLockOpen class名称="h-4 w-4 text-green-600" />
                      )}
                      {t("reverse分享s.modals.password.has密码")}
                    </FormLabel>
                    <Form描述>
                      {field.value
                        ? t("reverse分享s.labels.thisLinkProtected")
                        : t("reverse分享s.labels.thisLink公开")}
                    </Form描述>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={(checked) => {
                        field.onChange(checked);
                        if (!checked) {
                          form.setValue("password", "");
                        }
                      }}
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            {/* Campos de Senha */}
            {has密码 && (
              <div class名称="space-y-4">
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("reverse分享s.modals.password.password")}</FormLabel>
                      <FormControl>
                        <div class名称="relative">
                          <Input
                            type={show密码 ? "text" : "password"}
                            placeholder={t("reverse分享s.labels.enter密码")}
                            {...field}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            class名称="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                            onClick={() => setShow密码(!show密码)}
                          >
                            {show密码 ? <IconEyeOff class名称="h-4 w-4" /> : <IconEye class名称="h-4 w-4" />}
                          </Button>
                        </div>
                      </FormControl>
                      <Form描述>{t("reverse分享s.form.password.passwordHelp")}</Form描述>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}

            <DialogFooter class名称="gap-2">
              <Button type="button" variant="outline" onClick={handle关闭} disabled={isUpdating}>
                {t("reverse分享s.modals.password.cancel")}
              </Button>
              <Button type="submit" disabled={isUpdating}>
                {isUpdating ? (
                  <div class名称="flex items-center gap-2">
                    <div class名称="animate-spin">⠋</div>
                    {t("reverse分享s.modals.password.saving")}
                  </div>
                ) : (
                  t("reverse分享s.modals.password.save")
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
