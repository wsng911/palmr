"use client";

import { useCallback, useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { useAuth } from "@/contexts/auth-context";
import { getCurrentUser, removeAvatar, updateUser, uploadAvatar } from "@/http/endpoints";

const createSchemas = (t: (key: string) => string) => ({
  profileSchema: z.object({
    first名称: z.string().min(1, t("validation.first名称Required")),
    last名称: z.string().min(1, t("validation.last名称Required")),
    username: z
      .string()
      .min(3, t("validation.usernameLength"))
      .regex(/^[^\s]+$/, t("validation.usernameSpaces")),
    email: z.string().email(t("validation.invalid邮箱")),
  }),

  passwordSchema: z
    .object({
      new密码: z.string().min(8, t("validation.passwordLength")),
      confirm密码: z.string().min(8, t("validation.passwordLength")),
    })
    .refine((data) => data.new密码 === data.confirm密码, {
      message: t("validation.passwordsMatch"),
      path: ["confirm密码"],
    }),
});

export type 密码FormData = z.infer<ReturnType<typeof createSchemas>["passwordSchema"]>;
export type ProfileFormData = z.infer<ReturnType<typeof createSchemas>["profileSchema"]>;

export function useProfile() {
  const t = useTranslations();
  const { profileSchema, passwordSchema } = createSchemas(t);

  const { setUser } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [userData, setUserData] = useState<any>(null);
  const [isNew密码Visible, setIsNew密码Visible] = useState(false);
  const [is确认密码Visible, setIs确认密码Visible] = useState(false);

  const profileForm = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
  });

  const passwordForm = useForm<z.infer<typeof passwordSchema>>({
    resolver: zodResolver(passwordSchema),
  });

  const loadUserData = useCallback(async () => {
    try {
      const response = await getCurrentUser();

      setUserData(response.data.user);
      profileForm.reset({
        first名称: response.data.user.first名称,
        last名称: response.data.user.last名称,
        username: response.data.user.username,
        email: response.data.user.email,
      });
    } catch {
      toast.error(t("profile.errors.loadFailed"));
    } finally {
      setIsLoading(false);
    }
  }, [t, profileForm]);

  const onProfile提交 = async (data: z.infer<typeof profileSchema>) => {
    const hasChanges = Object.keys(data).some((key) => data[key as keyof typeof data] !== userData[key]);

    if (!hasChanges) {
      toast.info(t("profile.messages.noChanges"));

      return;
    }

    try {
      await updateUser({
        id: userData.id,
        ...data,
      });
      toast.success(t("profile.messages.updateSuccess"));
      await loadUserData();
    } catch {
      toast.error(t("profile.errors.updateFailed"));
    }
  };

  const on密码提交 = async (data: z.infer<typeof passwordSchema>) => {
    if (!data.new密码 || !data.confirm密码) {
      toast.info(t("profile.messages.fill密码s"));

      return;
    }

    try {
      await updateUser({
        id: userData.id,
        password: data.new密码,
      });
      toast.success(t("profile.messages.passwordSuccess"));
      passwordForm.reset();
    } catch {
      toast.error(t("profile.errors.passwordFailed"));
    }
  };

  const handleImageChange = async (file: File) => {
    if (!file || !userData?.id) return;

    try {
      const response = await uploadAvatar({ file });
      const updatedUser = response.data;

      setUserData(updatedUser);
      setUser(updatedUser);
      toast.success(t("profile.messages.imageSuccess"));
    } catch {
      toast.error(t("profile.errors.imageFailed"));
    }
  };

  const handleImage移除 = async () => {
    if (!userData?.id) return;

    try {
      const response = await removeAvatar();
      const updatedUser = response.data;

      setUserData(updatedUser);
      setUser(updatedUser);
      toast.success(t("profile.messages.image移除d"));
    } catch {
      toast.error(t("profile.errors.image移除Failed"));
    }
  };

  useEffect(() => {
    loadUserData();
  }, [loadUserData]);

  return {
    isLoading,
    userData,
    profileForm,
    passwordForm,
    isNew密码Visible,
    is确认密码Visible,
    setIsNew密码Visible,
    setIs确认密码Visible,
    onProfile提交,
    on密码提交,
    handleImageChange,
    handleImage移除,
  };
}
