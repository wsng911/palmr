import { Metadata } from "next";
import { getTranslations } from "next-intl/server";

interface LayoutProps {
  children: React.ReactNode;
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();

  return {
    title: `${t("forgot密码.pageTitle")}`,
  };
}

export default function Forgot密码Layout({ children }: LayoutProps) {
  return <>{children}</>;
}
