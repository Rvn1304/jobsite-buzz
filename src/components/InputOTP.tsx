import * as React from "react";
import { cn } from "@/lib/utils";

interface InputOTPProps extends React.InputHTMLAttributes<HTMLInputElement> {
  containerClassName?: string;
  maxLength?: number;
}

const InputOTPContext = React.createContext<{
  slots: { char: string; isActive: boolean; hasFakeCaret: boolean }[];
  isFocused: boolean;
} | null>(null);

const InputOTP = React.forwardRef<HTMLInputElement, InputOTPProps>(({
    value = "",
    onChange,
    maxLength = 6,
    containerClassName,
    className,
    disabled,
    ...props
}, ref) => {
    const [internalValue, setInternalValue] = React.useState<string | number | readonly string[]>(value);
    const [isFocused, setIsFocused] = React.useState(false);
    const inputRef = React.useRef<HTMLInputElement>(null);

    const currentValue = (value !== undefined ? value : internalValue).toString();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newVal = e.target.value.replace(/[^0-9]/g, "").slice(0, maxLength);
        if (!value) setInternalValue(newVal);
        const event = {
            ...e,
            target: {
                ...e.target,
                value: newVal
            }
        };
        // @ts-ignore
        if (onChange) onChange(event);
    };

    const slots = Array.from({ length: maxLength }).map((_, idx) => {
        const char = currentValue[idx] || "";
        const isActive = isFocused && (
            (currentValue.length === idx) ||
            (currentValue.length === maxLength && idx === maxLength - 1)
        );
        const hasFakeCaret = isActive && currentValue.length !== maxLength;

        return { char, isActive, hasFakeCaret };
    });

    return (
        <InputOTPContext.Provider value={{ slots, isFocused }}>
            <div
                className={cn("relative flex items-center justify-center", containerClassName)}
                onClick={() => inputRef.current?.focus()}
            >
                <input
                    ref={(node) => {
                        inputRef.current = node;
                        if (typeof ref === "function") ref(node);
                        else if (ref) (ref as any).current = node;
                    }}
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    value={currentValue}
                    onChange={handleChange}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    className="absolute inset-0 opacity-0 cursor-default"
                    style={{ caretColor: 'transparent' }}
                    disabled={disabled}
                    {...props}
                />
                <div className={cn("flex items-center gap-2", className)}>
                    {props.children}
                </div>
            </div>
        </InputOTPContext.Provider>
    );
});
InputOTP.displayName = "InputOTP";

const InputOTPGroup = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex items-center", className)} {...props} />
));
InputOTPGroup.displayName = "InputOTPGroup";

interface InputOTPSlotProps extends React.HTMLAttributes<HTMLDivElement> {
    index: number;
}

const InputOTPSlot = React.forwardRef<HTMLDivElement, InputOTPSlotProps>(({ index, className, ...props }, ref) => {
    const context = React.useContext(InputOTPContext);
    if (!context) return null;

    const { char, isActive, hasFakeCaret } = context.slots[index];

    return (
        <div
            ref={ref}
            className={cn(
                "relative flex h-14 w-12 items-center justify-center border border-white/10 text-xl font-bold transition-all first:rounded-l-xl last:rounded-r-xl bg-white/5",
                isActive && "z-10 border-blue-500/50 ring-2 ring-blue-500/20 bg-blue-500/5",
                className
            )}
            style={{
                backdropFilter: 'blur(8px)',
                textShadow: char ? '0 0 10px rgba(255,255,255,0.3)' : 'none'
            }}
            {...props}
        >
            {char}
            {hasFakeCaret && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <div className="animate-caret-blink h-6 w-[2px] bg-blue-400" />
                </div>
            )}
            <style dangerouslySetInnerHTML={{
                __html: `
          @keyframes caret-blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
          }
          .animate-caret-blink {
            animation: caret-blink 1s ease-in-out infinite;
          }
        `
            }} />
        </div>
    );
});
InputOTPSlot.displayName = "InputOTPSlot";

const InputOTPSeparator = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ ...props }, ref) => (
    <div ref={ref} role="separator" {...props} className="px-1">
        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)' }} />
    </div>
));
InputOTPSeparator.displayName = "InputOTPSeparator";

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator };
