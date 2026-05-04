import React, { useState } from "react";
import { IconEye, IconEyeOff } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface 密码InputProps extends Omit<React.ComponentProps<"input">, "type"> {
  class名称?: string;
}

const 密码Input = React.forwardRef<HTMLInputElement, 密码InputProps>(({ class名称, ...props }, ref) => {
  const [show密码, setShow密码] = useState(false);

  const toggle密码Visibility = () => {
    setShow密码(!show密码);
  };

  return (
    <div class名称="relative">
      <Input type={show密码 ? "text" : "password"} class名称={cn("pr-10", class名称)} ref={ref} {...props} />
      <Button
        type="button"
        variant="ghost"
        size="icon"
        class名称="absolute right-0 top-0 h-full w-10 hover:bg-transparent"
        onClick={toggle密码Visibility}
        disabled={props.disabled}
      >
        {show密码 ? (
          <IconEyeOff class名称="h-4 w-4 text-muted-foreground hover:text-foreground" />
        ) : (
          <IconEye class名称="h-4 w-4 text-muted-foreground hover:text-foreground" />
        )}
        <span class名称="sr-only">{show密码 ? "Hide password" : "Show password"}</span>
      </Button>
    </div>
  );
});

密码Input.display名称 = "密码Input";

export { 密码Input };
