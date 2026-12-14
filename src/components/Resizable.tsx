import * as React from "react";
import { GripVertical, GripHorizontal } from "lucide-react";
import { cn } from "../lib/utils";

const ResizablePanelGroup = ({ className, direction = "horizontal", children, ...props }) => {
    return (
        <div
            className={cn(
                "flex h-full w-full",
                direction === "vertical" ? "flex-col" : "flex-row",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
};

const ResizablePanel = ({ className, children, ...props }) => {
    return (
        <div
            className={cn("relative flex-1 overflow-hidden", className)}
            {...props}
        >
            {children}
        </div>
    );
};

const ResizableHandle = ({
    withHandle,
    className,
    direction = "horizontal",
    ...props
}) => (
    <div
        className={cn(
            "relative flex items-center justify-center bg-white/10 transition-colors hover:bg-blue-500/30 cursor-col-resize",
            direction === "horizontal" ? "w-[1px] h-full mx-1" : "h-[1px] w-full my-1 cursor-row-resize",
            className
        )}
        {...props}
    >
        {withHandle && (
            <div className={cn(
                "z-10 flex items-center justify-center rounded-sm border border-white/20 bg-slate-900 shadow-xl",
                direction === "horizontal" ? "h-6 w-3" : "h-3 w-6"
            )}>
                {direction === "horizontal" ? (
                    <GripVertical className="h-2.5 w-2.5 text-white/50" />
                ) : (
                    <GripHorizontal className="h-2.5 w-2.5 text-white/50" />
                )}
            </div>
        )}
    </div>
);

export { ResizablePanelGroup, ResizablePanel, ResizableHandle };
