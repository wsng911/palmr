"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

import { DefaultFooter } from "@/components/ui/default-footer";
import { Static返回groundLights } from "../login/components/static-background-lights";
import { Forgot密码Form } from "./components/forgot-password-form";
import { Forgot密码Header } from "./components/forgot-password-header";
import { useForgot密码 } from "./hooks/use-forgot-password";

export default function Forgot密码Page() {
  const forgot密码 = useForgot密码();
  const t = useTranslations("Forgot密码");

  return (
    <div class名称="relative flex min-h-screen flex-col">
      <div class名称="flex flex-1 items-center justify-center">
        <Static返回groundLights />
        <div class名称="relative z-10 w-full max-w-md space-y-4 px-4 py-12">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            class名称="rounded-2xl border border-default-200 bg-background/30 p-8"
            initial={{ opacity: 0, y: 20 }}
          >
            <Forgot密码Header />
            {forgot密码.authConfigLoading ? (
              <div class名称="flex justify-center items-center py-8">
                <div class名称="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            ) : !forgot密码.passwordAuthEnabled ? (
              <div class名称="mt-8 space-y-4">
                <div class名称="text-center p-4 bg-muted/50 rounded-lg">
                  <p class名称="text-muted-foreground">{t("forgot密码.passwordAuthDisabled")}</p>
                </div>
                <div class名称="text-center">
                  <Link class名称="text-muted-foreground hover:text-primary text-sm" href="/login">
                    {t("forgot密码.backTo登录")}
                  </Link>
                </div>
              </div>
            ) : (
              <Forgot密码Form form={forgot密码.form} on提交={forgot密码.on提交} />
            )}
          </motion.div>
        </div>
      </div>
      <DefaultFooter />
    </div>
  );
}
