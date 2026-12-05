import type { ReactNode } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

/**
 * A small "?" button that opens an explanation. A popover, not a hover
 * tooltip, so it works with a keyboard and on touch screens.
 */
export function HelpHint({
  label,
  children,
  className,
}: {
  /** Accessible name, e.g. "About te-form". */
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Popover>
      <PopoverTrigger
        aria-label={label}
        className={cn(
          // 24px hit area around a 16px glyph.
          "relative inline-grid h-4 w-4 shrink-0 place-items-center rounded-full border border-current text-[10px] leading-none text-muted-foreground",
          "before:absolute before:-inset-1 before:content-['']",
          "hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          className,
        )}
      >
        <span aria-hidden="true">?</span>
      </PopoverTrigger>
      <PopoverContent side="top" className="w-64 text-sm leading-relaxed">
        {children}
      </PopoverContent>
    </Popover>
  );
}
