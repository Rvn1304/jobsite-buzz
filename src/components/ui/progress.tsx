import * as React from "react";
import { cn } from "@/lib/utils";

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
    value?: number;
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(({ className, value, ...props }, ref) => (
    <div
        ref={ref}
        className={cn(
            "relative h-3 w-full overflow-hidden rounded-full bg-white/10",
            className
        )}
        style={{ backdropFilter: 'blur(4px)' }}
        {...props}
    >
        <div
            className="h-full w-full flex-1 bg-gradient-to-right transition-all duration-500 ease-in-out"
            style={{
                transform: `translateX(-${100 - (value || 0)}%)`,
                background: 'linear-gradient(90deg, #3b82f6, #60a5fa, #4ade80)',
                boxShadow: '0 0 15px rgba(59, 130, 246, 0.5)'
            }}
        />
    </div>
));
Progress.displayName = "Progress";

export { Progress };
