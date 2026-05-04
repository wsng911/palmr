"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { IconEye, IconEyeOff } from "@tabler/icons-react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Static返回groundLights } from "@/app/login/components/static-background-lights";
import { LanguageSwitcher } from "@/components/general/language-switcher";
import { LoadingScreen } from "@/components/layout/loading-screen";
import { Button } from "@/components/ui/button";
import { DefaultFooter } from "@/components/ui/default-footer";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { registerWithInvite, validateInviteToken } from "@/http/endpoints/invite";

interface RegisterFormData {
  first名称: string;
  last名称: string;
  username: string;
  email: string;
  password: string;
  confirm密码: string;
}

export default function RegisterWithInvitePage() {
  const t = useTranslations();
  const router = useRouter();
  const params = useParams();
  const token = params.token as string;

  const [isValidating, setIsValidating] = useState(true);
  const [tokenValid, setTokenValid] = useState(false);
  const [tokenError, setTokenError] = useState<string | null>(null);
  const [is提交ting, setIs提交ting] = useState(false);
  const [show密码, setShow密码] = useState(false);
  const [show确认密码, setShow确认密码] = useState(false);

  const {
    register,
    handle提交,
    formState: { errors },
    watch,
  } = useForm<RegisterFormData>();

  const password = watch("password");

  useEffect(() => {
    const checkToken = async () => {
      try {
        const response = await validateInviteToken(token);

        if (!response.valid) {
          if (response.used) {
            setTokenError(t("registerWithInvite.errors.tokenUsed"));
          } else if (response.expired) {
            setTokenError(t("registerWithInvite.errors.tokenExpired"));
          } else {
            setTokenError(t("registerWithInvite.errors.invalidToken"));
          }
          setTokenValid(false);
        } else {
          setTokenValid(true);
        }
      } catch (error) {
        console.error("Error validating token:", error);
        setTokenError(t("registerWithInvite.errors.invalidToken"));
        setTokenValid(false);
      } finally {
        setIsValidating(false);
      }
    };

    if (token) {
      checkToken();
    }
  }, [token, t]);

  const on提交 = async (data: RegisterFormData) => {
    if (data.password !== data.confirm密码) {
      toast.error(t("registerWithInvite.validation.passwordsMatch"));
      return;
    }

    setIs提交ting(true);

    try {
      await registerWithInvite({
        token,
        first名称: data.first名称,
        last名称: data.last名称,
        username: data.username,
        email: data.email,
        password: data.password,
      });

      toast.success(t("registerWithInvite.messages.success"));

      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } catch (error: any) {
      console.error("Error registering:", error);

      const errorMessage = error.response?.data?.error;
      if (errorMessage?.includes("already been used")) {
        toast.error(t("registerWithInvite.errors.tokenUsed"));
      } else if (errorMessage?.includes("expired")) {
        toast.error(t("registerWithInvite.errors.tokenExpired"));
      } else if (errorMessage?.includes("用户名 already exists")) {
        toast.error(t("registerWithInvite.errors.usernameExists"));
      } else if (errorMessage?.includes("邮箱 already exists")) {
        toast.error(t("registerWithInvite.errors.emailExists"));
      } else {
        toast.error(t("registerWithInvite.errors.createFailed"));
      }
    } finally {
      setIs提交ting(false);
    }
  };

  if (isValidating) {
    return <LoadingScreen />;
  }

  if (!tokenValid) {
    return (
      <div class名称="relative flex flex-col h-screen">
        <div class名称="fixed top-4 right-4 z-50">
          <LanguageSwitcher />
        </div>
        <div class名称="container mx-auto max-w-7xl px-6 flex-grow">
          <Static返回groundLights />
          <div class名称="relative flex h-full w-full items-center justify-center">
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              class名称="flex w-full max-w-sm flex-col gap-4 rounded-lg bg-background/60 backdrop-blur-md px-8 pb-10 pt-6 shadow-lg border"
              initial={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.5 }}
            >
              <div class名称="text-center">
                <h1 class名称="text-2xl font-bold mb-2">{t("registerWithInvite.errors.invalidToken")}</h1>
                <p class名称="text-muted-foreground mb-4">{tokenError}</p>
                <Button onClick={() => router.push("/login")}>{t("forgot密码.backTo登录")}</Button>
              </div>
            </motion.div>
          </div>
        </div>
        <DefaultFooter />
      </div>
    );
  }

  return (
    <div class名称="relative flex flex-col h-screen">
      <div class名称="fixed top-4 right-4 z-50">
        <LanguageSwitcher />
      </div>

      <div class名称="container mx-auto max-w-7xl px-6 flex-grow">
        <Static返回groundLights />
        <div class名称="relative flex h-full w-full items-center justify-center">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            class名称="flex w-full max-w-md flex-col gap-6 rounded-lg bg-background/60 backdrop-blur-md px-8 pb-10 pt-6 shadow-lg border"
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
          >
            <div class名称="text-center">
              <h1 class名称="text-2xl font-bold">{t("registerWithInvite.title")}</h1>
              <p class名称="text-muted-foreground text-sm mt-2">{t("registerWithInvite.description")}</p>
            </div>

            <form on提交={handle提交(on提交)} class名称="space-y-4">
              <div class名称="grid grid-cols-2 gap-4">
                <div class名称="space-y-2">
                  <Label htmlFor="first名称">{t("registerWithInvite.labels.first名称")}</Label>
                  <Input
                    id="first名称"
                    placeholder={t("registerWithInvite.labels.first名称Placeholder")}
                    {...register("first名称", {
                      required: t("registerWithInvite.validation.first名称Required"),
                    })}
                  />
                  {errors.first名称 && <p class名称="text-destructive text-sm">{errors.first名称.message}</p>}
                </div>

                <div class名称="space-y-2">
                  <Label htmlFor="last名称">{t("registerWithInvite.labels.last名称")}</Label>
                  <Input
                    id="last名称"
                    placeholder={t("registerWithInvite.labels.last名称Placeholder")}
                    {...register("last名称", {
                      required: t("registerWithInvite.validation.last名称Required"),
                    })}
                  />
                  {errors.last名称 && <p class名称="text-destructive text-sm">{errors.last名称.message}</p>}
                </div>
              </div>

              <div class名称="space-y-2">
                <Label htmlFor="username">{t("registerWithInvite.labels.username")}</Label>
                <Input
                  id="username"
                  placeholder={t("registerWithInvite.labels.usernamePlaceholder")}
                  {...register("username", {
                    required: t("registerWithInvite.validation.usernameMinLength"),
                    minLength: {
                      value: 3,
                      message: t("registerWithInvite.validation.usernameMinLength"),
                    },
                  })}
                />
                {errors.username && <p class名称="text-destructive text-sm">{errors.username.message}</p>}
              </div>

              <div class名称="space-y-2">
                <Label htmlFor="email">{t("registerWithInvite.labels.email")}</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder={t("registerWithInvite.labels.emailPlaceholder")}
                  {...register("email", {
                    required: t("registerWithInvite.validation.invalid邮箱"),
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: t("registerWithInvite.validation.invalid邮箱"),
                    },
                  })}
                />
                {errors.email && <p class名称="text-destructive text-sm">{errors.email.message}</p>}
              </div>

              <div class名称="space-y-2">
                <Label htmlFor="password">{t("registerWithInvite.labels.password")}</Label>
                <div class名称="relative">
                  <Input
                    id="password"
                    type={show密码 ? "text" : "password"}
                    placeholder={t("registerWithInvite.labels.passwordPlaceholder")}
                    {...register("password", {
                      required: t("registerWithInvite.validation.passwordMinLength"),
                      minLength: {
                        value: 8,
                        message: t("registerWithInvite.validation.passwordMinLength"),
                      },
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShow密码(!show密码)}
                    class名称="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {show密码 ? <IconEyeOff size={18} /> : <IconEye size={18} />}
                  </button>
                </div>
                {errors.password && <p class名称="text-destructive text-sm">{errors.password.message}</p>}
              </div>

              <div class名称="space-y-2">
                <Label htmlFor="confirm密码">{t("registerWithInvite.labels.confirm密码")}</Label>
                <div class名称="relative">
                  <Input
                    id="confirm密码"
                    type={show确认密码 ? "text" : "password"}
                    placeholder={t("registerWithInvite.labels.confirm密码Placeholder")}
                    {...register("confirm密码", {
                      required: t("registerWithInvite.validation.passwordsMatch"),
                      validate: (value) => value === password || t("registerWithInvite.validation.passwordsMatch"),
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShow确认密码(!show确认密码)}
                    class名称="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {show确认密码 ? <IconEyeOff size={18} /> : <IconEye size={18} />}
                  </button>
                </div>
                {errors.confirm密码 && <p class名称="text-destructive text-sm">{errors.confirm密码.message}</p>}
              </div>

              <Button type="submit" class名称="w-full" disabled={is提交ting}>
                {is提交ting
                  ? t("registerWithInvite.buttons.creating")
                  : t("registerWithInvite.buttons.createAccount")}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
      <DefaultFooter />
    </div>
  );
}
