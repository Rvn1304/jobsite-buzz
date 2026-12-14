import * as React from "react";
import { cn } from "@/lib/utils";

const ScrollArea = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, children, ...props }, ref) => (
    <div
        ref={ref}
        className={cn("relative overflow-hidden group custom-scrollbar", className)}
        {...props}
    >
        <div className="h-full w-full overflow-auto scroll-smooth pr-1">
            {children}
        </div>
        <style dangerouslySetInnerHTML={{
            __html: `
        .custom-scrollbar div::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .custom-scrollbar div::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar div::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          transition: all 0.3s;
        }
        .custom-scrollbar div::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `
        }} />
    </div>
));
ScrollArea.displayName = "ScrollArea";

const ScrollBar = () => null; // Not needed with custom-scrollbar approach

export { ScrollArea, ScrollBar };
