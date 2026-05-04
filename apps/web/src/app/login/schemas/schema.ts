import { useTranslations } from "next-intl";
import * as z from "zod";

type TFunction = ReturnType<typeof useTranslations>;

export const create登录Schema = (t: TFunction, passwordAuthEnabled: boolean = true) =>
  z.object({
    emailOr用户名: z.string().min(1, t("validation.emailOr用户名Required")),
    password: passwordAuthEnabled ? z.string().min(1, t("validation.passwordRequired")) : z.string().optional(),
  });

export type 登录FormValues = z.infer<ReturnType<typeof create登录Schema>>;
