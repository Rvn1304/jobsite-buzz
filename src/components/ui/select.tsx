import * as React from "react";
import { Check, ChevronDown } from "lucide-react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

interface SelectContextType {
    currentValue: any;
    onSelect: (value: any) => void;
    isOpen: boolean;
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
    triggerRef: React.RefObject<HTMLButtonElement>;
}

const SelectContext = React.createContext<SelectContextType | null>(null);

interface SelectProps {
    children: React.ReactNode;
    value?: any;
    onValueChange?: (value: any) => void;
    defaultValue?: any;
}

export const Select = ({ children, value, onValueChange, defaultValue }: SelectProps) => {
    const [internalValue, setInternalValue] = React.useState(defaultValue || "");
    const [isOpen, setIsOpen] = React.useState(false);
    const triggerRef = React.useRef<HTMLButtonElement>(null);

    const currentValue = value !== undefined ? value : internalValue;
    const onSelect = (val: any) => {
        if (value === undefined) setInternalValue(val);
        if (onValueChange) onValueChange(val);
        setIsOpen(false);
    };

    return (
        <SelectContext.Provider value={{ currentValue, onSelect, isOpen, setIsOpen, triggerRef }}>
            <div className="relative w-full">
                {children}
            </div>
        </SelectContext.Provider>
    );
};

export const SelectTrigger = React.forwardRef<
    HTMLButtonElement,
    React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, children, ...props }, ref) => {
    const context = React.useContext(SelectContext);
    if (!context) throw new Error("SelectTrigger must be used within a Select");
    const { isOpen, setIsOpen, triggerRef } = context;

    return (
        <button
            ref={(node) => {
                // Handle both internal ref and forwarded ref
                // @ts-ignore
                triggerRef.current = node;
                if (typeof ref === "function") ref(node);
                else if (ref) (ref as React.MutableRefObject<HTMLButtonElement | null>).current = node;
            }}
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
                "flex h-12 w-full items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition-all hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500/50",
                className
            )}
            style={{ backdropFilter: 'blur(8px)' }}
            {...props}
        >
            <span className="truncate">{children}</span>
            <ChevronDown className={cn("h-4 w-4 opacity-50 transition-transform", isOpen && "rotate-180")} />
        </button>
    );
});

interface SelectContentProps {
    children: React.ReactNode;
    className?: string;
    sideOffset?: number;
}

export const SelectContent = ({ children, className, sideOffset = 4 }: SelectContentProps) => {
    const context = React.useContext(SelectContext);
    if (!context) return null;
    const { isOpen, setIsOpen, triggerRef } = context;

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [coords, setCoords] = React.useState({ top: 0, left: 0, width: 0 });

    // eslint-disable-next-line react-hooks/rules-of-hooks
    React.useEffect(() => {
        if (isOpen && triggerRef.current) {
            const rect = triggerRef.current.getBoundingClientRect();
            setCoords({
                top: rect.bottom + window.scrollY + sideOffset,
                left: rect.left + window.scrollX,
                width: rect.width
            });

            const handleClickOutside = (e: MouseEvent) => {
                if (triggerRef.current && !triggerRef.current.contains(e.target as Node)) {
                    setIsOpen(false);
                }
            };
            document.addEventListener("mousedown", handleClickOutside);
            return () => document.removeEventListener("mousedown", handleClickOutside);
        }
    }, [isOpen, triggerRef, sideOffset, setIsOpen]);

    if (!isOpen) return null;

    return createPortal(
        <div
            style={{
                position: 'absolute',
                top: coords.top,
                left: coords.left,
                width: coords.width,
                zIndex: 6000,
                overflow: 'hidden',
                borderRadius: '16px',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                background: 'rgba(15, 23, 42, 0.95)',
                backdropFilter: 'blur(24px) saturate(180%)',
                boxShadow: '0 20px 50px -12px rgba(0, 0, 0, 0.5)',
                animation: 'selectIn 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
            className={className}
        >
            <div className="max-h-60 overflow-auto p-1">
                {children}
            </div>
            <style dangerouslySetInnerHTML={{
                __html: `
          @keyframes selectIn {
            from { opacity: 0; transform: translateY(-10px) scale(0.98); }
            to { opacity: 1; transform: translateY(0) scale(1); }
          }
        `
            }} />
        </div>,
        document.body
    );
};

interface SelectItemProps {
    children: React.ReactNode;
    value: any;
    className?: string;
}

export const SelectItem = ({ children, value, className }: SelectItemProps) => {
    const context = React.useContext(SelectContext);
    if (!context) return null;
    const { currentValue, onSelect } = context;

    const isSelected = currentValue === value;

    return (
        <div
            onClick={() => onSelect(value)}
            className={cn(
                "relative flex w-full cursor-pointer select-none items-center rounded-lg py-2.5 pl-10 pr-4 text-sm outline-none transition-colors hover:bg-white/10 text-white/80 hover:text-white",
                isSelected && "bg-blue-500/20 text-white font-medium",
                className
            )}
        >
            <span className="absolute left-3 flex h-3.5 w-3.5 items-center justify-center">
                {isSelected && <Check className="h-4 w-4 text-blue-400" />}
            </span>
            {children}
        </div>
    );
};

export const SelectValue = ({ placeholder }: { placeholder?: string }) => {
    const context = React.useContext(SelectContext);
    if (!context) return <span>{placeholder}</span>;
    return <span>{context.currentValue || placeholder}</span>;
};

export const SelectGroup = ({ children }: { children: React.ReactNode }) => <>{children}</>;
export const SelectLabel = ({ children }: { children: React.ReactNode }) => (
    <div className="px-10 py-2 text-xs font-bold text-white/40 uppercase tracking-widest">{children}</div>
);
export const SelectSeparator = () => <div className="mx-1 my-1 h-px bg-white/10" />;
