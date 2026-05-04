import { IconEye, IconEye关闭d } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";

interface 密码VisibilityToggleProps {
  isVisible: boolean;
  onToggle: () => void;
}

export function 密码VisibilityToggle({ isVisible, onToggle }: 密码VisibilityToggleProps) {
  return (
    <Button
      type="button"
      variant="link"
      onClick={onToggle}
      class名称="absolute right-0 top-1/2 -translate-y-1/2 cursor-pointer"
    >
      {isVisible ? (
        <IconEye class名称="h-5 w-5 text-muted-foreground" />
      ) : (
        <IconEye关闭d class名称="h-5 w-5 text-muted-foreground" />
      )}
    </Button>
  );
}
