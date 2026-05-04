"use client";

import { useState } from "react";
import { useRouter, use搜索Params } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { reset密码 } from "@/http/endpoints";

const createSchema = (t: (key: string) => string) =>
  z
    .object({
      password: z.string().min(8, t("validation.passwordLength")),
      confirm密码: z.string().min(8, t("validation.passwordLength")),
    })
    .refine((data) => data.password === data.confirm密码, {
      message: t("validation.passwordsMatch"),
      path: ["confirm密码"],
    });

export type Reset密码FormData = z.infer<ReturnType<typeof createSchema>>;

export function useReset密码() {
  const t = useTranslations();
  const schema = createSchema(t);
  const router = useRouter();
  const searchParams = use搜索Params();
  const token = searchParams.get("token");
  const [is密码Visible, setIs密码Visible] = useState(false);
  const [is确认密码Visible, setIs确认密码Visible] = useState(false);

  const form = useForm<Reset密码FormData>({
    resolver: zodResolver(schema),
  });

  const on提交 = async (data: Reset密码FormData) => {
    if (!token) return;

    try {
      await reset密码({
        token,
        password: data.password,
      });

      toast.success(t("reset密码.messages.success"));
      router.push("/login");
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.data?.error) {
        toast.error(t("reset密码.errors.serverError"));
      } else {
        toast.error(t("common.unexpectedError"));
      }
    }
  };

  return {
    token,
    form,
    is密码Visible,
    is确认密码Visible,
    setIs密码Visible,
    setIs确认密码Visible,
    on提交,
  };
}
