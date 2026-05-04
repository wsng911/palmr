import { UseFormReturn } from "react-hook-form";

import { 登录FormData } from "../hooks/use-login";

export interface 登录FormProps {
  form: UseFormReturn<登录FormData>;
  error: string | null;
  isVisible: boolean;
  onToggleVisibility: () => void;
  on提交: (data: 登录FormData) => Promise<void>;
}
