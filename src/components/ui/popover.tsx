import * as React from "react";
import ReactDOM from "react-dom";
import { cn } from "@/lib/utils";

interface PopoverContextProps {
    isOpen: boolean;
    setIsOpen: (value: boolean) => void;
    closePopover: () => void;
    triggerRef: React.RefObject<HTMLDivElement>;
}

const PopoverContext = React.createContext<PopoverContextProps | null>(null);

interface PopoverProps {
    children: React.ReactNode;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
}

export const Popover = ({ children, open, onOpenChange }: PopoverProps) => {
    const [internalOpen, setInternalOpen] = React.useState(false);
    const triggerRef = React.useRef<HTMLDivElement>(null);

    const isControlled = open !== undefined;
    const isOpen = isControlled ? open : internalOpen;
    const setIsOpen = (val: boolean) => {
        if (isControlled && onOpenChange) {
            onOpenChange(val);
        } else {
            setInternalOpen(val);
        }
    };

    const closePopover = () => setIsOpen(false);

    return (
        <PopoverContext.Provider value={{ isOpen, setIsOpen, closePopover, triggerRef }}>
            <div style={{ position: "relative", display: "inline-block" }}>
                {children}
            </div>
        </PopoverContext.Provider>
    );
};

interface PopoverTriggerProps extends React.HTMLAttributes<HTMLDivElement> {
    asChild?: boolean;
}

export const PopoverTrigger = ({ children, asChild, ...props }: PopoverTriggerProps) => {
    const context = React.useContext(PopoverContext);
    if (!context) throw new Error("PopoverTrigger must be used within Popover");
    const { setIsOpen, isOpen, triggerRef } = context;

    const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (React.isValidElement(children) && children.props?.onClick) {
            children.props.onClick(e);
        }
        setIsOpen(!isOpen);
    };

    if (asChild && React.isValidElement(children)) {
        return React.cloneElement(children as React.ReactElement<any>, {
            ref: triggerRef,
            onClick: handleClick,
            ...props
        });
    }

    return (
        <div
            ref={triggerRef}
            onClick={handleClick}
            style={{ cursor: "pointer" }}
            {...props}
        >
            {children}
        </div>
    );
};

interface PopoverContentProps extends React.HTMLAttributes<HTMLDivElement> {
    align?: "start" | "center" | "end";
    sideOffset?: number;
}

export const PopoverContent = React.forwardRef<HTMLDivElement, PopoverContentProps>(({ className, align = "center", sideOffset = 8, style, children, ...props }, ref) => {
    const context = React.useContext(PopoverContext);
    if (!context) return null;
    const { isOpen, triggerRef, closePopover } = context;
    const [coords, setCoords] = React.useState({ top: 0, left: 0 });
    const contentRef = React.useRef<HTMLDivElement | null>(null);

    React.useEffect(() => {
        if (isOpen && triggerRef.current) {
            const rect = triggerRef.current.getBoundingClientRect();
            setCoords({
                top: rect.bottom + window.scrollY + sideOffset,
                left: rect.left + window.scrollX + (rect.width / 2)
            });

            const handleClickOutside = (e: MouseEvent) => {
                if (contentRef.current && !contentRef.current.contains(e.target as Node) &&
                    triggerRef.current && !triggerRef.current.contains(e.target as Node)) {
                    closePopover();
                }
            };

            document.addEventListener("mousedown", handleClickOutside);
            return () => document.removeEventListener("mousedown", handleClickOutside);
        }
    }, [isOpen, triggerRef, sideOffset, closePopover]);

    if (!isOpen) return null;

    return ReactDOM.createPortal(
        <div
            ref={(node) => {
                if (typeof ref === "function") ref(node);
                else if (ref) (ref as any).current = node;
                contentRef.current = node;
            }}
            style={{
                position: "absolute",
                top: coords.top,
                left: coords.left,
                transform: "translateX(-50%)",
                zIndex: 5500,
                minWidth: "18rem",
                padding: "1rem",
                borderRadius: "16px",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                background: "rgba(15, 23, 42, 0.85)",
                backdropFilter: "blur(24px) saturate(180%)",
                boxShadow: "0 20px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05)",
                color: "white",
                animation: "popoverIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                outline: "none",
                ...style
            }}
            className={cn("popover-content", className)}
            {...props}
        >
            {children}
            <style dangerouslySetInnerHTML={{
                __html: `
          @keyframes popoverIn {
            from { opacity: 0; transform: translateX(-50%) translateY(10px) scale(0.95); }
            to { opacity: 1; transform: translateX(-50%) translateY(0) scale(1); }
          }
        `
            }} />
        </div>,
        document.body
    );
});
