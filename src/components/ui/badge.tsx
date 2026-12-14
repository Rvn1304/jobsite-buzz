import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
    "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 backdrop-blur-sm",
    {
        variants: {
            variant: {
                default:
                    "border-transparent bg-gradient-to-r from-[#4ade80] to-[#3b82f6] text-white shadow-[0_2px_10px_rgba(74,222,128,0.2)]",
                secondary:
                    "border-[rgba(99,102,241,0.2)] bg-[rgba(99,102,241,0.15)] text-[#a5b4fc]",
                destructive:
                    "border-[rgba(239,68,68,0.2)] bg-[rgba(239, 68, 68, 0.15)] text-[#fca5a5]",
                outline: "border-white/15 text-[#94a3b8]",
                success:
                    "border-[rgba(74,222,128,0.2)] bg-[rgba(74,222,128,0.15)] text-[#86efac]",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    }
)

export interface BadgeProps
    extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> { }

function Badge({ className, variant, ...props }: BadgeProps) {
    return (
        <div className={cn(badgeVariants({ variant }), className)} {...props} />
    )
}

export { Badge, badgeVariants }
