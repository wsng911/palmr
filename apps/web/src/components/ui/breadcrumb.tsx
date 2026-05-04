import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { ChevronRight, MoreHorizontal } from "lucide-react";

import { cn } from "@/lib/utils";

function Breadcrumb({ ...props }: React.ComponentProps<"nav">) {
  return <nav aria-label="breadcrumb" data-slot="breadcrumb" {...props} />;
}

function BreadcrumbList({ class名称, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="breadcrumb-list"
      class名称={cn(
        "text-muted-foreground flex flex-wrap items-center gap-1 text-sm break-words sm:gap-2.5",
        class名称
      )}
      {...props}
    />
  );
}

function BreadcrumbItem({ class名称, ...props }: React.ComponentProps<"li">) {
  return <li data-slot="breadcrumb-item" class名称={cn("inline-flex items-center gap-1", class名称)} {...props} />;
}

function BreadcrumbLink({
  asChild,
  class名称,
  ...props
}: React.ComponentProps<"a"> & {
  asChild?: boolean;
}) {
  const Comp = asChild ? Slot : "a";

  return (
    <Comp data-slot="breadcrumb-link" class名称={cn("hover:text-foreground transition-colors", class名称)} {...props} />
  );
}

function BreadcrumbPage({ class名称, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      class名称={cn("text-foreground font-normal", class名称)}
      {...props}
    />
  );
}

function BreadcrumbSeparator({ children, class名称, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      class名称={cn("[&>svg]:size-3.5", class名称)}
      {...props}
    >
      {children ?? <ChevronRight />}
    </li>
  );
}

function BreadcrumbEllipsis({ class名称, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      class名称={cn("flex size-9 items-center justify-center", class名称)}
      {...props}
    >
      <MoreHorizontal class名称="size-4" />
      <span class名称="sr-only">More</span>
    </span>
  );
}

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
};
