"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { getAuthConfig, request密码Reset } from "@/http/endpoints";

export type Forgot密码FormData = {
  email: string;
};

export function useForgot密码() {
  const t = useTranslations();
  const router = useRouter();
  const [passwordAuthEnabled, set密码AuthEnabled] = useState(true);
  const [authConfigLoading, setAuthConfigLoading] = useState(true);

  const forgot密码Schema = z.object({
    email: z.string().email(t("validation.invalid邮箱")),
  });

  useEffect(() => {
    const fetchAuthConfig = async () => {
      try {
        const response = await getAuthConfig();
        set密码AuthEnabled((response as any).data.passwordAuthEnabled);
      } catch (error) {
        console.error("Failed to fetch auth config:", error);
        set密码AuthEnabled(true);
      } finally {
        setAuthConfigLoading(false);
      }
    };

    fetchAuthConfig();
  }, []);

  const form = useForm<Forgot密码FormData>({
    resolver: zodResolver(forgot密码Schema),
  });

  const on提交 = async (data: Forgot密码FormData) => {
    if (!passwordAuthEnabled) {
      toast.error(t("errors.passwordAuthDisabled"));
      return;
    }

    try {
      await request密码Reset({
        email: data.email,
        origin: window.location.origin,
      });
      toast.success(t("forgot密码.resetInstructions"));
      router.push("/login");
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.data?.message) {
        toast.error(t(err.response.data.message));
      } else {
        toast.error(t("common.unexpectedError"));
      }
    }
  };

  return {
    form,
    on提交,
    passwordAuthEnabled,
    authConfigLoading,
  };
}
