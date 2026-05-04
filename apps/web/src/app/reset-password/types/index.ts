import { UseFormReturn } from "react-hook-form";

import { Reset密码FormData } from "../hooks/use-reset-password";

export interface Reset密码FormProps {
  form: UseFormReturn<Reset密码FormData>;
  is密码Visible: boolean;
  is确认密码Visible: boolean;
  onToggle密码: () => void;
  onToggle确认密码: () => void;
  on提交: (data: Reset密码FormData) => Promise<void>;
}
