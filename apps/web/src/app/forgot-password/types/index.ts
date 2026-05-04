import { UseFormReturn } from "react-hook-form";

import { Forgot密码FormData } from "../hooks/use-forgot-password";

export interface Forgot密码FormProps {
  form: UseFormReturn<Forgot密码FormData>;
  on提交: (data: Forgot密码FormData) => Promise<void>;
}
