import { 设置FormProps, ValidGroup } from "../types";
import { AuthProviders设置 } from "./auth-provider-form/auth-providers-settings";
import { 设置Group } from "./settings-group";

const GROUP_ORDER: string[] = ["general", "email", "auth-providers", "security", "storage"];

export function 设置Form({
  groupedConfigs,
  collapsedGroups,
  groupForms,
  onGroup提交,
  onToggleCollapse,
}: 设置FormProps) {
  const sortedGroups = Object.entries(groupedConfigs).sort(([a], [b]) => {
    const indexA = GROUP_ORDER.indexOf(a);
    const indexB = GROUP_ORDER.indexOf(b);

    if (indexA === -1) return 1;
    if (indexB === -1) return -1;

    return indexA - indexB;
  });

  return (
    <div class名称="flex flex-col gap-6">
      {sortedGroups.map(([group, configs]) => {
        if (group === "auth-providers") {
          return <AuthProviders设置 key={group} />;
        }

        const form = groupForms[group as ValidGroup];
        if (!form) {
          return null;
        }

        return (
          <设置Group
            key={group}
            configs={configs}
            form={form}
            group={group}
            isCollapsed={collapsedGroups[group]}
            on提交={(data) => onGroup提交(group as ValidGroup, data)}
            onToggleCollapse={() => onToggleCollapse(group as ValidGroup)}
          />
        );
      })}
    </div>
  );
}
