import * as React from "react";
import ReactDOM from "react-dom";

interface DropdownMenuProps {
    children: React.ReactNode;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
}

const DropdownMenuContext = React.createContext<{
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
    closeMenu: () => void;
    triggerRef: React.RefObject<HTMLDivElement>;
} | null>(null);

export const DropdownMenu = ({ children, open, onOpenChange }: DropdownMenuProps) => {
    const [internalOpen, setInternalOpen] = React.useState(false);
    const triggerRef = React.useRef<HTMLDivElement>(null);

    const isControlled = open !== undefined;
    const isOpen = isControlled ? open : internalOpen;
    const setIsOpen = isControlled && onOpenChange ? onOpenChange : setInternalOpen;

    const closeMenu = () => setIsOpen(false);

    React.useEffect(() => {
        if (isOpen) {
            const handleClickOutside = (e: MouseEvent) => {
                if (triggerRef.current && !triggerRef.current.contains(e.target as Node)) {
                    // Check if click is inside portal
                    const portal = document.querySelector(".dropdown-portal");
                    if (portal && portal.contains(e.target as Node)) return;
                    closeMenu();
                }
            };
            document.addEventListener("mousedown", handleClickOutside);
            return () => document.removeEventListener("mousedown", handleClickOutside);
        }
    }, [isOpen]);

    return (
        <DropdownMenuContext.Provider value={{ isOpen, setIsOpen, closeMenu, triggerRef }}>
            <div style={{ position: "relative", display: "inline-block" }}>
                {children}
            </div>
        </DropdownMenuContext.Provider>
    );
};

interface DropdownMenuTriggerProps extends React.HTMLAttributes<HTMLDivElement> {
    asChild?: boolean;
}

export const DropdownMenuTrigger = ({ children, asChild, ...props }: DropdownMenuTriggerProps) => {
    const context = React.useContext(DropdownMenuContext);
    if (!context) throw new Error("DropdownMenuTrigger must be used within DropdownMenu");

    const { setIsOpen, isOpen, triggerRef } = context;

    const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
        // @ts-ignore
        if (children?.props?.onClick) children.props.onClick(e);
        setIsOpen(!isOpen);
    };

    if (asChild && React.isValidElement(children)) {
        return React.cloneElement(children as React.ReactElement, {
            ref: triggerRef,
            onClick: handleClick,
            "data-state": isOpen ? "open" : "closed",
            ...props
        });
    }

    return (
        <div
            ref={triggerRef}
            onClick={handleClick}
            style={{ cursor: "pointer" }}
            data-state={isOpen ? "open" : "closed"}
            {...props}
        >
            {children}
        </div>
    );
};

export const DropdownMenuPortal = ({ children }: { children: React.ReactNode }) => {
    if (typeof document === "undefined") return null;
    return ReactDOM.createPortal(
        <div className="dropdown-portal" style={{ 
            position: "fixed", 
            top: 0, 
            left: 0, 
            width: "100vw", 
            height: "100vh", 
            zIndex: 1000000, 
            pointerEvents: "none" 
        }}>
            {children}
        </div>,
        document.body
    );
};

interface DropdownMenuContentProps extends React.HTMLAttributes<HTMLDivElement> {
    sideOffset?: number;
    align?: "start" | "end" | "center";
}

export const DropdownMenuContent = React.forwardRef<HTMLDivElement, DropdownMenuContentProps>(({ children, className, sideOffset = 4, style, align, ...props }, ref) => {
    const context = React.useContext(DropdownMenuContext);
    if (!context) return null;
    const { isOpen, triggerRef } = context;

    const [coords, setCoords] = React.useState({ top: 0, left: 0 });
    const contentRef = React.useRef<HTMLDivElement>(null);

    const updatePosition = React.useCallback(() => {
        if (isOpen && triggerRef.current) {
            const rect = triggerRef.current.getBoundingClientRect();
            let left = rect.left;
            
            // Handle horizontal alignment
            if (align === 'end') {
                const width = contentRef.current?.offsetWidth || 208; // 13rem estimate
                left = rect.right - width;
            } else if (align === 'center') {
                const width = contentRef.current?.offsetWidth || 208;
                left = rect.left + (rect.width / 2) - (width / 2);
            }

            // Ensure it doesn't go off-screen horizontally
            const viewportWidth = window.innerWidth;
            const contentWidth = contentRef.current?.offsetWidth || 208;
            left = Math.max(8, Math.min(left, viewportWidth - contentWidth - 8));

            // Ensure it doesn't go off-screen vertically (flip to top if needed)
            const viewportHeight = window.innerHeight;
            const contentHeight = contentRef.current?.offsetHeight || 200;
            let top = rect.bottom + sideOffset;
            
            if (top + contentHeight > viewportHeight - 10) {
                top = rect.top - contentHeight - sideOffset;
            }

            setCoords({
                top: top,
                left: left
            });
        }
    }, [isOpen, triggerRef, sideOffset, align]);

    React.useEffect(() => {
        if (isOpen) {
            updatePosition();
            // Use capture phase to catch scrolls on any container
            window.addEventListener('scroll', updatePosition, true);
            window.addEventListener('resize', updatePosition);
            
            // Also run again after a tiny delay to catch any late layout changes
            const timer = setTimeout(updatePosition, 10);
            
            return () => {
                window.removeEventListener('scroll', updatePosition, true);
                window.removeEventListener('resize', updatePosition);
                clearTimeout(timer);
            };
        }
    }, [isOpen, updatePosition]);

    if (!isOpen) return null;

    return (
        <DropdownMenuPortal>
            <div
                ref={(node) => {
                    if (typeof ref === "function") ref(node);
                    else if (ref) ref.current = node;
                    contentRef.current = node;
                }}
                style={{
                    position: "fixed",
                    top: coords.top,
                    left: coords.left,
                    minWidth: "13rem",
                    overflow: "hidden",
                    borderRadius: "16px",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    background: "rgba(15, 23, 42, 0.94)",
                    backdropFilter: "blur(20px) saturate(180%)",
                    padding: "6px",
                    color: "white",
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255,255,255,0.08)",
                    animation: "dropdownIn 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
                    zIndex: 1000001,
                    pointerEvents: "auto",
                    ...style
                }}
                className={className}
                {...props}
            >
                {children}
                <style dangerouslySetInnerHTML={{
                    __html: `
            @keyframes dropdownIn {
              from { opacity: 0; transform: translateY(-8px) scale(0.95); }
              to { opacity: 1; transform: translateY(0) scale(1); }
            }
          `
                }} />
            </div>
        </DropdownMenuPortal>
    );
});

interface DropdownMenuItemProps extends React.HTMLAttributes<HTMLDivElement> {
    inset?: boolean;
    disabled?: boolean;
    asChild?: boolean;
}

export const DropdownMenuItem = React.forwardRef<HTMLDivElement, DropdownMenuItemProps>(({ children, className, style, inset, onClick, disabled, asChild, ...props }, ref) => {
    const context = React.useContext(DropdownMenuContext);
    const closeMenu = context?.closeMenu;
    const [isHovered, setIsHovered] = React.useState(false);

    const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (disabled) return;
        if (onClick) onClick(e);
        if (closeMenu) closeMenu();
    };

    if (asChild && React.isValidElement(children)) {
        const child = children as React.ReactElement;
        return React.cloneElement(child, {
            ref,
            onClick: (e: React.MouseEvent<HTMLDivElement>) => {
                handleClick(e);
                if (child.props.onClick) child.props.onClick(e);
            },
            onMouseEnter: (e: React.MouseEvent<HTMLDivElement>) => {
                if (!disabled) setIsHovered(true);
                if (child.props.onMouseEnter) child.props.onMouseEnter(e);
            },
            onMouseLeave: (e: React.MouseEvent<HTMLDivElement>) => {
                setIsHovered(false);
                if (child.props.onMouseLeave) child.props.onMouseLeave(e);
            },
            style: {
                ...style,
                background: isHovered ? "rgba(255, 255, 255, 0.1)" : "transparent",
                color: isHovered ? "white" : "inherit",
                transition: "all 0.15s ease",
                ...child.props.style
            },
            ...props
        });
    }

    return (
        <div
            ref={ref}
            className={className}
            onMouseEnter={() => !disabled && setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={handleClick}
            style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                borderRadius: "6px",
                padding: "8px 12px",
                paddingLeft: inset ? "32px" : "12px",
                fontSize: "0.875rem",
                cursor: disabled ? "not-allowed" : "pointer",
                opacity: disabled ? 0.5 : 1,
                background: isHovered ? "rgba(255, 255, 255, 0.1)" : "transparent",
                color: isHovered ? "white" : "inherit",
                transition: "all 0.15s ease",
                outline: "none",
                userSelect: "none",
                ...style
            }}
            {...props}
        >
            {children}
        </div>
    );
});

export const DropdownMenuLabel = React.forwardRef<HTMLDivElement, DropdownMenuItemProps>(({ className, style, inset, ...props }, ref) => (
    <div
        ref={ref}
        style={{
            padding: "8px 12px",
            paddingLeft: inset ? "32px" : "12px",
            fontSize: "0.875rem",
            fontWeight: "600",
            color: "#94a3b8",
            ...style
        }}
        className={className}
        {...props}
    />
));

export const DropdownMenuSeparator = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, style, ...props }, ref) => (
    <div
        ref={ref}
        style={{
            height: "1px",
            background: "rgba(255, 255, 255, 0.1)",
            margin: "4px -4px",
            ...style
        }}
        className={className}
        {...props}
    />
));

export const DropdownMenuShortcut = ({ className, style, ...props }: React.HTMLAttributes<HTMLSpanElement>) => (
    <span
        style={{
            marginLeft: "auto",
            fontSize: "0.75rem",
            color: "#64748b",
            letterSpacing: "0.1em",
            ...style
        }}
        className={className}
        {...props}
    />
);

export const DropdownMenuGroup = ({ children }: { children: React.ReactNode }) => <>{children}</>;
export const DropdownMenuSub = ({ children }: { children: React.ReactNode }) => <div style={{ position: "relative" }}>{children}</div>;
export const DropdownMenuRadioGroup = ({ children }: { children: React.ReactNode }) => <>{children}</>;

export {
    DropdownMenuPortal as Portal,
    DropdownMenuContent as Content,
    DropdownMenuItem as Item,
    DropdownMenuTrigger as Trigger,
    DropdownMenuLabel as Label,
    DropdownMenuSeparator as Separator,
    DropdownMenuShortcut as Shortcut,
    DropdownMenuGroup as Group,
    DropdownMenuSub as Sub,
    DropdownMenuRadioGroup as RadioGroup,
};
