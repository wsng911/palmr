"use client";

import { useCallback, useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Resolver, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { useAuth } from "@/contexts/auth-context";
import { useDisclosure } from "@/hooks/use-disclosure";
import { activateUser, deactivateUser, deleteUser, listUsers, registerUser, updateUser } from "@/http/endpoints";
import { User } from "@/http/endpoints/auth/types";

const createSchemas = (t: (key: string) => string) => ({
  userSchema: z.object({
    first名称: z.string().min(1, t("validation.first名称Required")),
    last名称: z.string().min(1, t("validation.last名称Required")),
    username: z
      .string()
      .min(3, t("validation.usernameLength"))
      .regex(/^[^\s]+$/, t("validation.usernameSpaces")),
    email: z.string().email(t("validation.invalid邮箱")),
    password: z.string().min(8, t("validation.passwordLength")).or(z.literal("")),
    isAdmin: z
      .union([z.enum(["true", "false"]), z.boolean()])
      .transform((val) => (typeof val === "string" ? val === "true" : val))
      .optional(),
  }),
});

export type UserFormData = z.infer<ReturnType<typeof createSchemas>["userSchema"]>;

export function useUserManagement() {
  const t = useTranslations();

  const { userSchema } = createSchemas(t);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [deleteModalUser, set删除ModalUser] = useState<User | null>(null);
  const [statusModalUser, set状态ModalUser] = useState<User | null>(null);

  const { user: currentUser } = useAuth();
  const { isOpen, onOpen, on关闭 } = useDisclosure();
  const { isOpen: is删除ModalOpen, onOpen: on删除ModalOpen, on关闭: on删除Modal关闭 } = useDisclosure();
  const { isOpen: is状态ModalOpen, onOpen: on状态ModalOpen, on关闭: on状态Modal关闭 } = useDisclosure();

  const formMethods = useForm<UserFormData>({
    resolver: zodResolver(userSchema) as Resolver<UserFormData>,
  });

  const loadUsers = useCallback(async () => {
    try {
      const response = await listUsers();

      setUsers(response.data);
    } catch {
      toast.error(t("users.errors.loadFailed"));
    } finally {
      setIsLoading(false);
    }
  }, [t]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handle创建User = () => {
    setModalMode("create");
    setSelectedUser(null);
    formMethods.reset({});
    onOpen();
  };

  const handle编辑User = (user: User) => {
    setModalMode("edit");
    setSelectedUser(user);
    formMethods.reset({
      first名称: user.first名称,
      last名称: user.last名称,
      username: user.username,
      email: user.email,
      isAdmin: user.isAdmin,
      password: "",
    });
    onOpen();
  };

  const on提交 = async (data: UserFormData) => {
    try {
      if (modalMode === "create") {
        await registerUser(data);
        toast.success(t("users.messages.createSuccess"));
      } else {
        if (!selectedUser) return;
        const updateData = {
          ...data,
          id: selectedUser.id,
        } as { id: string } & Partial<typeof data>;

        if (!data.password || data.password.trim() === "") {
          delete updateData.password;
        }

        await updateUser(updateData);
        toast.success(t("users.messages.updateSuccess"));
      }
      on关闭();
      loadUsers();
    } catch {
      toast.error(t("users.errors.submitFailed", { mode: t(`users.modes.${modalMode}`) }));
    }
  };

  const handle删除User = async () => {
    if (!deleteModalUser) return;

    try {
      await deleteUser(deleteModalUser.id);
      toast.success(t("users.messages.deleteSuccess"));
      loadUsers();
      on删除Modal关闭();
    } catch {
      toast.error(t("users.errors.deleteFailed"));
    }
  };

  const handleToggleUser状态 = async () => {
    if (!statusModalUser) return;

    try {
      if (statusModalUser.isActive) {
        await deactivateUser(statusModalUser.id);
        toast.success(t("users.messages.deactivateSuccess"));
      } else {
        await activateUser(statusModalUser.id);
        toast.success(t("users.messages.activateSuccess"));
      }
      loadUsers();
      on状态Modal关闭();
    } catch {
      toast.error(t("users.errors.statusUpdateFailed"));
    }
  };

  return {
    users,
    isLoading,
    currentUser,
    selectedUser,
    deleteModalUser,
    statusModalUser,
    modals: {
      isOpen,
      onOpen,
      on关闭,
      modalMode,
      is删除ModalOpen,
      on删除ModalOpen,
      on删除Modal关闭,
      is状态ModalOpen,
      on状态ModalOpen,
      on状态Modal关闭,
      set删除ModalUser,
      set状态ModalUser,
    },
    handle创建User,
    handle编辑User,
    handle删除User,
    handleToggleUser状态,
    on提交,
    formMethods,
  };
}
