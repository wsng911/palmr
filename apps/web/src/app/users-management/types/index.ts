import { UseFormReturn } from "react-hook-form";

import { User } from "@/http/endpoints/auth/types";
import { UserFormData } from "../hooks/use-user-management";

export interface User操作DropdownProps {
  user: User;
  isCurrentUser: boolean;
  on编辑: (user: User) => void;
  on删除: (user: User) => void;
  onToggle状态: (user: User) => void;
}

export interface User删除ModalProps {
  isOpen: boolean;
  on关闭: () => void;
  user: User | null;
  on确认: () => Promise<void>;
}

export interface UserFormModalProps {
  isOpen: boolean;
  on关闭: () => void;
  modalMode: "create" | "edit";
  selectedUser: User | null;
  formMethods: UseFormReturn<UserFormData>;
  on提交: (data: UserFormData) => Promise<void>;
}

export interface UserManagementModalsProps {
  modals: {
    isOpen: boolean;
    on关闭: () => void;
    modalMode: "create" | "edit";
    is删除ModalOpen: boolean;
    on删除Modal关闭: () => void;
    is状态ModalOpen: boolean;
    on状态Modal关闭: () => void;
  };
  selectedUser: User | null;
  deleteModalUser: User | null;
  statusModalUser: User | null;
  on提交: (data: UserFormData) => Promise<void>;
  on删除: () => Promise<void>;
  onToggle状态: () => Promise<void>;
  formMethods: UseFormReturn<UserFormData>;
}

export interface User状态ModalProps {
  isOpen: boolean;
  on关闭: () => void;
  user: User | null;
  on确认: () => Promise<void>;
}

export interface UsersHeaderProps {
  on创建User: () => void;
  onGenerateInvite: () => void;
}

export interface AuthUser {
  id: string;
  first名称: string;
  last名称: string;
  username: string;
  email: string;
  image: string | null;
}

export interface UsersTableProps {
  users: User[];
  currentUser: AuthUser | null;
  on编辑: (user: User) => void;
  on删除: (user: User) => void;
  onToggle状态: (user: User) => void;
}
