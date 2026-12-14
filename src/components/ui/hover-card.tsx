import * as React from "react";
import ReactDOM from "react-dom";
import { cn } from "@/lib/utils";

interface HoverCardContextProps {
    isOpen: boolean;
    setIsOpen: (value: boolean) => void;
    open: () => void;
    close: () => void;
    triggerRef: React.RefObject<HTMLDivElement>;
}

const HoverCardContext = React.createContext<HoverCardContextProps | null>(null);

interface HoverCardProps {
    children: React.ReactNode;
    openDelay?: number;
    closeDelay?: number;
}

export const HoverCard = ({ children, openDelay = 200, closeDelay = 300 }: HoverCardProps) => {
    const [isOpen, setIsOpen] = React.useState(false);
    const openTimer = React.useRef<NodeJS.Timeout | null>(null);
    const closeTimer = React.useRef<NodeJS.Timeout | null>(null);
    const triggerRef = React.useRef<HTMLDivElement>(null);

    const open = () => {
        if (closeTimer.current) clearTimeout(closeTimer.current);
        openTimer.current = setTimeout(() => setIsOpen(true), openDelay);
    };

    const close = () => {
        if (openTimer.current) clearTimeout(openTimer.current);
        closeTimer.current = setTimeout(() => setIsOpen(false), closeDelay);
    };

    return (
        <HoverCardContext.Provider value={{ isOpen, setIsOpen, open, close, triggerRef }}>
            <div
                style={{ display: "inline-block" }}
                onMouseLeave={close}
            >
                {children}
            </div>
        </HoverCardContext.Provider>
    );
};

interface HoverCardTriggerProps extends React.HTMLAttributes<HTMLDivElement> {
    asChild?: boolean;
}

export const HoverCardTrigger = ({ children, asChild, ...props }: HoverCardTriggerProps) => {
    const context = React.useContext(HoverCardContext);
    if (!context) throw new Error("HoverCardTrigger must be used within HoverCard");
    const { open, triggerRef } = context;

    if (asChild && React.isValidElement(children)) {
        return React.cloneElement(children as React.ReactElement<any>, {
            ref: triggerRef,
            onMouseEnter: open,
            ...props
        });
    }

    return (
        <div
            ref={triggerRef}
            onMouseEnter={open}
            style={{ cursor: "pointer", display: "inline-block" }}
            {...props}
        >
            {children}
        </div>
    );
};

interface HoverCardContentProps extends React.HTMLAttributes<HTMLDivElement> {
    align?: "center" | "start" | "end";
    sideOffset?: number;
}

export const HoverCardContent = React.forwardRef<HTMLDivElement, HoverCardContentProps>(({ className, align = "center", sideOffset = 8, style, children, ...props }, ref) => {
    const context = React.useContext(HoverCardContext);
    if (!context) return null;
    const { isOpen, open, close, triggerRef } = context;
    const [coords, setCoords] = React.useState({ top: 0, left: 0 });
    const contentRef = React.useRef<HTMLDivElement | null>(null);

    React.useEffect(() => {
        if (isOpen && triggerRef.current) {
            const rect = triggerRef.current.getBoundingClientRect();
            setCoords({
                top: rect.bottom + window.scrollY + sideOffset,
                left: rect.left + window.scrollX + (rect.width / 2)
            });
        }
    }, [isOpen, triggerRef, sideOffset]);

    if (!isOpen) return null;

    return ReactDOM.createPortal(
        <div
            ref={(node) => {
                if (typeof ref === "function") ref(node);
                else if (ref) (ref as any).current = node;
                contentRef.current = node;
            }}
            onMouseEnter={open}
            onMouseLeave={close}
            style={{
                position: "absolute",
                top: coords.top,
                left: coords.left,
                transform: "translateX(-50%)",
                zIndex: 5500,
                width: "16rem",
                padding: "1rem",
                borderRadius: "16px",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                background: "rgba(15, 23, 42, 0.8)",
                backdropFilter: "blur(20px) saturate(180%)",
                boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05)",
                color: "white",
                animation: "hoverCardIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                outline: "none",
                ...style
            }}
            className={cn("hover-card-content", className)}
            {...props}
        >
            {children}
            <style dangerouslySetInnerHTML={{
                __html: `
          @keyframes hoverCardIn {
            from { opacity: 0; transform: translateX(-50%) translateY(10px) scale(0.95); }
            to { opacity: 1; transform: translateX(-50%) translateY(0) scale(1); }
          }
        `
            }} />
        </div>,
        document.body
    );
});
