import * as React from "react";
import { cn } from "@/lib/utils";

interface RadioGroupContextProps {
    currentValue: string | null;
    onChange: (value: string) => void;
}

const RadioGroupContext = React.createContext<RadioGroupContextProps | null>(null);

interface RadioGroupProps extends React.HTMLAttributes<HTMLDivElement> {
    value?: string;
    onValueChange?: (value: string) => void;
}

const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(({ className, value, onValueChange, children, ...props }, ref) => {
    const [internalValue, setInternalValue] = React.useState<string | null>(null);

    const currentValue = value !== undefined ? value : internalValue;
    const onChange = (val: string) => {
        if (onValueChange) {
            onValueChange(val);
        } else {
            setInternalValue(val);
        }
    };

    return (
        <RadioGroupContext.Provider value={{ currentValue, onChange }}>
            <div
                ref={ref}
                className={cn("grid gap-3", className)}
                role="radiogroup"
                {...props}
            >
                {children}
            </div>
        </RadioGroupContext.Provider>
    );
});
RadioGroup.displayName = "RadioGroup";

interface RadioGroupItemProps extends React.HTMLAttributes<HTMLDivElement> {
    value: string;
}

const RadioGroupItem = React.forwardRef<HTMLDivElement, RadioGroupItemProps>(({ className, value, children, ...props }, ref) => {
    const context = React.useContext(RadioGroupContext);
    if (!context) return null;

    const isChecked = context.currentValue === value;

    return (
        <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => context.onChange(value)}
        >
            <div
                ref={ref}
                role="radio"
                aria-checked={isChecked}
                className={cn(
                    "h-5 w-5 rounded-full border transition-all duration-200 flex items-center justify-center",
                    isChecked
                        ? "border-blue-500 bg-blue-500/10 shadow-[0_0_10px_rgba(59,130,246,0.3)]"
                        : "border-white/20 bg-white/5 hover:border-white/40",
                    className
                )}
                {...props}
            >
                <div
                    className={cn(
                        "h-2.5 w-2.5 rounded-full bg-white transition-transform duration-200",
                        isChecked ? "scale-100" : "scale-0"
                    )}
                    style={{ boxShadow: isChecked ? '0 0 8px #fff' : 'none' }}
                />
            </div>
            {children && (
                <label className="text-sm font-medium text-white/80 group-hover:text-white cursor-pointer select-none">
                    {children}
                </label>
            )}
        </div>
    );
});
RadioGroupItem.displayName = "RadioGroupItem";

export { RadioGroup, RadioGroupItem };
