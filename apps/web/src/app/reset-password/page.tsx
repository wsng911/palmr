"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { DefaultFooter } from "@/components/ui/default-footer";
import { Static返回groundLights } from "../login/components/static-background-lights";
import { Reset密码Form } from "./components/reset-password-form";
import { Reset密码Header } from "./components/reset-password-header";
import { useReset密码 } from "./hooks/use-reset-password";

export default function Reset密码Page() {
  const t = useTranslations();

  const router = useRouter();
  const reset密码 = useReset密码();

  useEffect(() => {
    if (!reset密码.token) {
      toast.error(t("reset密码.errors.invalidToken"));
      router.push("/login");
    }
  }, [reset密码.token, router, t]);

  return (
    <div class名称="relative flex min-h-screen flex-col">
      <div class名称="flex flex-1 items-center justify-center">
        <Static返回groundLights />
        <div class名称="relative z-10 w-full max-w-md space-y-4 px-4 py-12">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            class名称="rounded-2xl border border-default-200 bg-black/20 p-8"
            initial={{ opacity: 0, y: 20 }}
          >
            <Reset密码Header />
            <Reset密码Form
              form={reset密码.form}
              is确认密码Visible={reset密码.is确认密码Visible}
              is密码Visible={reset密码.is密码Visible}
              on提交={reset密码.on提交}
              onToggle确认密码={() =>
                reset密码.setIs确认密码Visible(!reset密码.is确认密码Visible)
              }
              onToggle密码={() => reset密码.setIs密码Visible(!reset密码.is密码Visible)}
            />
          </motion.div>
        </div>
      </div>
      <DefaultFooter />
    </div>
  );
}
