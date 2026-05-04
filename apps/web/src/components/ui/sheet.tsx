"use client";

import * as React from "react";
import * as SheetPrimitive from "@radix-ui/react-dialog";
import { XIcon } from "lucide-react";

import { cn } from "@/lib/utils";

function Sheet({ ...props }: React.ComponentProps<typeof SheetPrimitive.Root>) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />;
}

function SheetTrigger({ ...props }: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

function Sheet关闭({ ...props }: React.ComponentProps<typeof SheetPrimitive.关闭>) {
  return <SheetPrimitive.关闭 data-slot="sheet-close" {...props} />;
}

function SheetPortal({ ...props }: React.ComponentProps<typeof SheetPrimitive.Portal>) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />;
}

function SheetOverlay({ class名称, ...props }: React.ComponentProps<typeof SheetPrimitive.Overlay>) {
  return (
    <SheetPrimitive.Overlay
      data-slot="sheet-overlay"
      class名称={cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        class名称
      )}
      {...props}
    />
  );
}

function SheetContent({
  class名称,
  children,
  side = "right",
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & {
  side?: "top" | "right" | "bottom" | "left";
}) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        class名称={cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out fixed z-50 flex flex-col gap-4 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500",
          side === "right" &&
            "data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm",
          side === "left" &&
            "data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm",
          side === "top" &&
            "data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top inset-x-0 top-0 h-auto border-b",
          side === "bottom" &&
            "data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom inset-x-0 bottom-0 h-auto border-t",
          class名称
        )}
        {...props}
      >
        {children}
        <SheetPrimitive.关闭 class名称="ring-offset-background focus:ring-ring data-[state=open]:bg-secondary absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none">
          <XIcon class名称="size-4" />
          <span class名称="sr-only">关闭</span>
        </SheetPrimitive.关闭>
      </SheetPrimitive.Content>
    </SheetPortal>
  );
}

function SheetHeader({ class名称, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sheet-header" class名称={cn("flex flex-col gap-1.5 p-4", class名称)} {...props} />;
}

function SheetFooter({ class名称, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sheet-footer" class名称={cn("mt-auto flex flex-col gap-2 p-4", class名称)} {...props} />;
}

function SheetTitle({ class名称, ...props }: React.ComponentProps<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      class名称={cn("text-foreground font-semibold", class名称)}
      {...props}
    />
  );
}

function Sheet描述({ class名称, ...props }: React.ComponentProps<typeof SheetPrimitive.描述>) {
  return (
    <SheetPrimitive.描述
      data-slot="sheet-description"
      class名称={cn("text-muted-foreground text-sm", class名称)}
      {...props}
    />
  );
}

export { Sheet, SheetTrigger, Sheet关闭, SheetContent, SheetHeader, SheetFooter, SheetTitle, Sheet描述 };
