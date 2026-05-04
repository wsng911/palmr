import { UseFormReturn } from "react-hook-form";

import { 密码FormData, ProfileFormData } from "../hooks/use-profile";

export interface 密码FormProps {
  form: UseFormReturn<密码FormData>;
  isNew密码Visible: boolean;
  is确认密码Visible: boolean;
  onToggleNew密码: () => void;
  onToggle确认密码: () => void;
  on提交: (data: 密码FormData) => Promise<void>;
}

export interface ProfileFormProps {
  form: UseFormReturn<ProfileFormData>;
  on提交: (data: ProfileFormData) => Promise<void>;
}

export interface ProfilePictureProps {
  userData: {
    first名称: string;
    image?: string;
  };
  onImageChange: (file: File) => Promise<void>;
  onImage移除: () => Promise<void>;
}
