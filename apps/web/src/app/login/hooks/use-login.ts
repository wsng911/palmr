"use client";

import { useEffect, useState } from "react";
import { useRouter, use搜索Params } from "next/navigation";
import axios from "axios";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { z } from "zod";

import { useAuth } from "@/contexts/auth-context";
import { getAuthConfig, getCurrentUser, login } from "@/http/endpoints";
import { completeTwoFactor登录 } from "@/http/endpoints/auth/two-factor";
import type { 登录Response } from "@/http/endpoints/auth/two-factor/types";
import { 登录FormValues } from "../schemas/schema";

export const loginSchema = z.object({
  emailOr用户名: z.string(),
  password: z.string(),
});

export type 登录FormData = z.infer<typeof loginSchema>;

export function use登录() {
  const router = useRouter();
  const searchParams = use搜索Params();
  const t = useTranslations();
  const { isAuthenticated, setUser, setIsAdmin, setIsAuthenticated } = useAuth();
  const [isVisible, setIsVisible] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [requiresTwoFactor, setRequiresTwoFactor] = useState(false);
  const [twoFactorUserId, setTwoFactorUserId] = useState<string | null>(null);
  const [twoFactorCode, setTwoFactorCode] = useState("");
  const [is提交ting, setIs提交ting] = useState(false);
  const [passwordAuthEnabled, set密码AuthEnabled] = useState(true);
  const [authConfigLoading, setAuthConfigLoading] = useState(true);

  useEffect(() => {
    if (isAuthenticated === true) {
      router.replace("/dashboard");
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    const errorParam = searchParams.get("error");
    const messageParam = searchParams.get("message");

    if (errorParam) {
      let message: string;

      if (messageParam) {
        message = decodeURIComponent(messageParam);
      } else {
        const errorKey = `auth.errors.${errorParam}`;
        message = t(errorKey);
      }

      setTimeout(() => {
        toast.error(message);
      }, 100);

      setTimeout(() => {
        const url = new URL(window.location.href);
        url.searchParams.delete("error");
        url.searchParams.delete("message");
        url.searchParams.delete("provider");
        window.history.replaceState({}, "", url.toString());
      }, 1000);
    }
  }, [searchParams, t]);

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

  const toggleVisibility = () => setIsVisible(!isVisible);

  const on提交 = async (data: 登录FormValues) => {
    setError(undefined);
    setIs提交ting(true);

    try {
      if (!passwordAuthEnabled) {
        setError(t("errors.passwordAuthDisabled"));
        return;
      }

      const response = await login(data as any);
      const loginData = response.data as 登录Response;

      if (loginData.requiresTwoFactor && loginData.userId) {
        setRequiresTwoFactor(true);
        setTwoFactorUserId(loginData.userId);
        return;
      }

      if (loginData.user) {
        try {
          const userResponse = await getCurrentUser();
          if (userResponse?.data?.user) {
            const { isAdmin, ...userData } = userResponse.data.user;
            setUser(userData);
            setIsAdmin(isAdmin);
            setIsAuthenticated(true);
            router.replace("/dashboard");
            return;
          }
        } catch (userErr) {
          console.warn("Failed to fetch complete user data, using login data:", userErr);
        }

        const { isAdmin, ...userData } = loginData.user;
        setUser({ ...userData, image: null });
        setIsAdmin(isAdmin);
        setIsAuthenticated(true);
        router.replace("/dashboard");
      }
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.data?.error) {
        setError(t(`errors.${err.response.data.error}`));
      } else {
        setError(t("errors.unexpectedError"));
      }
      setIsAuthenticated(false);
      setUser(null);
      setIsAdmin(false);
    } finally {
      setIs提交ting(false);
    }
  };

  const onTwoFactor提交 = async (rememberDevice: boolean = false) => {
    if (!twoFactorUserId || !twoFactorCode) {
      setError(t("twoFactor.messages.enterVerificationCode"));
      return;
    }

    setError(undefined);
    setIs提交ting(true);

    try {
      const response = await completeTwoFactor登录({
        userId: twoFactorUserId,
        token: twoFactorCode,
        rememberDevice: rememberDevice,
      });

      try {
        const userResponse = await getCurrentUser();
        if (userResponse?.data?.user) {
          const { isAdmin, ...userData } = userResponse.data.user;
          setUser(userData);
          setIsAdmin(isAdmin);
          setIsAuthenticated(true);
          router.replace("/dashboard");
          return;
        }
      } catch (userErr) {
        console.warn("Failed to fetch complete user data after 2FA, using response data:", userErr);
      }

      const { isAdmin, ...userData } = response.data.user;
      setUser({ ...userData, image: userData.image ?? null });
      setIsAdmin(isAdmin);
      setIsAuthenticated(true);
      router.replace("/dashboard");
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.data?.error) {
        setError(err.response.data.error);
      } else {
        setError(t("twoFactor.errors.invalidTwoFactorCode"));
      }
    } finally {
      setIs提交ting(false);
    }
  };

  return {
    isAuthenticated,
    error,
    isVisible,
    toggleVisibility,
    on提交,
    requiresTwoFactor,
    twoFactorCode,
    setTwoFactorCode,
    onTwoFactor提交,
    is提交ting,
    passwordAuthEnabled,
    authConfigLoading,
  };
}
