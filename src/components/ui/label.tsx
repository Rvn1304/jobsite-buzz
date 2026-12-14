import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * High-fidelity Label component matching the Radix/Shadcn API
 */
const Label = React.forwardRef<
    HTMLLabelElement,
    React.LabelHTMLAttributes<HTMLLabelElement> & { className?: string; style?: React.CSSProperties }
>(({ className, ...props }, ref) => (
    <label
        ref={ref}
        className={cn(
            "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
            className
        )}
        style={{
            display: 'inline-block',
            color: '#cbd5e1',
            fontSize: '0.875rem',
            fontWeight: '500',
            marginBottom: '0.5rem',
            userSelect: 'none',
            transition: 'color 0.2s ease',
            ...props.style
        }}
        {...props}
    />
));
Label.displayName = "Label";

export { Label };
