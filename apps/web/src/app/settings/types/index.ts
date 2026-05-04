import { UseFormReturn } from "react-hook-form";

export type ValidGroup = "security" | "email" | "general" | "storage";

export interface 设置FormProps {
  groupedConfigs: Record<string, Config[]>;
  collapsedGroups: Record<string, boolean>;
  groupForms: Record<ValidGroup, UseFormReturn<any>>;
  onGroup提交: (group: ValidGroup, data: any) => Promise<void>;
  onToggleCollapse: (group: ValidGroup) => void;
}

export interface 设置GroupProps {
  group: string;
  configs: Config[];
  form: UseFormReturn<{
    configs: Record<string, string>;
  }>;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  on提交: (data: any) => Promise<void>;
}

export interface ConfigInputProps {
  config: Config;
  register: UseFormReturn<any>["register"];
  setValue: UseFormReturn<any>["setValue"];
  error?: any;
  smtpEnabled?: string;
}

export type GroupFormData = {
  configs: Record<string, string | number>;
};

export type ConfigType = "text" | "number" | "boolean" | "bigint";

export type Config = {
  key: string;
  value: string;
  group: string;
  description?: string;
  type: ConfigType;
};
