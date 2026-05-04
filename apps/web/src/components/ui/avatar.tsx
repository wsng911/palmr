"use client";

import * as React from "react";
import * as AvatarPrimitive from "@radix-ui/react-avatar";

import { cn } from "@/lib/utils";

function Avatar({ class名称, ...props }: React.ComponentProps<typeof AvatarPrimitive.Root>) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      class名称={cn("relative flex size-8 shrink-0 overflow-hidden rounded-full", class名称)}
      {...props}
    />
  );
}

function AvatarImage({ class名称, ...props }: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image data-slot="avatar-image" class名称={cn("aspect-square size-full", class名称)} {...props} />
  );
}

function AvatarFallback({ class名称, ...props }: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      class名称={cn("bg-muted flex size-full items-center justify-center rounded-full", class名称)}
      {...props}
    />
  );
}

export { Avatar, AvatarImage, AvatarFallback };
