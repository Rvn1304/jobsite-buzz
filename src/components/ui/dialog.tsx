import * as React from "react";
// I'll use our custom implementation but match the API
// This ensures the "WOW" glassmorphic look remains
import ReactDOM from "react-dom";

interface DialogContextType {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
    closeDialog: () => void;
}

const DialogContext = React.createContext<DialogContextType | undefined>(undefined);

interface DialogProps {
    children: React.ReactNode;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
}

const Dialog = ({ children, open, onOpenChange }: DialogProps) => {
    const [internalOpen, setInternalOpen] = React.useState(false);

    const isControlled = open !== undefined;
    const isOpen = isControlled ? open : internalOpen;
    const setIsOpen = (val: boolean) => {
        if (isControlled && onOpenChange) {
            onOpenChange(val);
        } else {
            setInternalOpen(val);
        }
    };

    const closeDialog = () => setIsOpen(false);

    React.useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
            const handleEscape = (e: KeyboardEvent) => {
                if (e.key === "Escape") closeDialog();
            };
            window.addEventListener("keydown", handleEscape);
            return () => {
                document.body.style.overflow = "unset";
                window.removeEventListener("keydown", handleEscape);
            };
        }
    }, [isOpen]);

    return (
        <DialogContext.Provider value={{ isOpen, setIsOpen, closeDialog }}>
            {children}
        </DialogContext.Provider>
    );
};

interface DialogTriggerProps extends React.HTMLAttributes<HTMLDivElement> {
    asChild?: boolean;
}

const DialogTrigger = ({ children, asChild, ...props }: DialogTriggerProps) => {
    const context = React.useContext(DialogContext);
    if (!context) throw new Error("Dialog components must be used within Dialog");
    const { setIsOpen } = context;

    const handleClick = (e: React.MouseEvent) => {
        if (React.isValidElement(children) && (children.props as any)?.onClick) {
            (children.props as any).onClick(e);
        }
        setIsOpen(true);
    };

    if (asChild && React.isValidElement(children)) {
        return React.cloneElement(children as React.ReactElement<any>, { onClick: handleClick, ...props });
    }

    return (
        <div onClick={handleClick} style={{ display: "inline-block", cursor: "pointer" }} {...props}>
            {children}
        </div>
    );
};

const DialogPortal = ({ children }: { children: React.ReactNode }) => {
    if (typeof document === "undefined") return null;
    return ReactDOM.createPortal(children, document.body);
};

const DialogOverlay = () => {
    const context = React.useContext(DialogContext);
    if (!context) return null;
    const { isOpen, closeDialog } = context;
    if (!isOpen) return null;

    return (
        <div
            onClick={closeDialog}
            style={{
                position: "fixed",
                inset: 0,
                zIndex: 5000,
                background: "rgba(0, 0, 0, 0.5)",
                backdropFilter: "blur(8px)",
                animation: "dialogFadeIn 0.3s ease-out",
            }}
        />
    );
};

interface DialogCloseProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    asChild?: boolean;
}

const DialogClose = ({ children, asChild, ...props }: DialogCloseProps) => {
    const context = React.useContext(DialogContext);
    if (!context) return null;
    const { closeDialog } = context;

    if (asChild && React.isValidElement(children)) {
        return React.cloneElement(children as React.ReactElement<any>, { onClick: closeDialog, ...props });
    }

    return (
        <button onClick={closeDialog} {...props}>
            {children}
        </button>
    );
};

const DialogContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, children, style, ...props }, ref) => {
    const context = React.useContext(DialogContext);
    if (!context) return null;
    const { isOpen, closeDialog } = context;
    if (!isOpen) return null;

    return (
        <DialogPortal>
            <DialogOverlay />
            <div
                ref={ref}
                style={{
                    position: "fixed",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    zIndex: 5001,
                    width: "95%",
                    maxWidth: "600px",
                    maxHeight: "90vh",
                    overflowY: "auto",
                    padding: "2rem",
                    background: "rgba(15, 23, 42, 0.8)",
                    backdropFilter: "blur(20px) saturate(180%)",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    borderRadius: "24px",
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.05)",
                    color: "white",
                    animation: "dialogZoomIn 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                    ...style,
                } as React.CSSProperties}
                className={`dialog-content ${className || ""}`}
                {...props}
            >
                <button
                    onClick={closeDialog}
                    style={{
                        position: "absolute",
                        top: "1.25rem",
                        right: "1.25rem",
                        background: "rgba(255, 255, 255, 0.05)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        color: "white",
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        transition: "all 0.2s",
                        zIndex: 10,
                    }}
                    onMouseOver={(e) => (e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)")}
                    onMouseOut={(e) => (e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)")}
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
                {children}

                <style dangerouslySetInnerHTML={{
                    __html: `
            @keyframes dialogFadeIn { from { opacity: 0; } to { opacity: 1; } }
            @keyframes dialogZoomIn { 
              from { opacity: 0; transform: translate(-50%, -45%) scale(0.95); } 
              to { opacity: 1; transform: translate(-50%, -50%) scale(1); } 
            }
          `
                }} />
            </div>
        </DialogPortal>
    );
});
DialogContent.displayName = "DialogContent";

const DialogHeader = ({ className, style, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
    <div style={{ marginBottom: "1.5rem", ...style } as React.CSSProperties} className={className} {...props} />
);

const DialogFooter = ({ className, style, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
    <div
        className={className}
        style={{
            marginTop: "2rem",
            display: "flex",
            justifyContent: "flex-end",
            gap: "0.75rem",
            ...style,
        } as React.CSSProperties}
        {...props}
    />
);

const DialogTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(({ className, style, ...props }, ref) => (
    <h2
        ref={ref}
        className={className}
        style={{
            fontSize: "1.5rem",
            fontWeight: "700",
            margin: "0 0 0.5rem 0",
            background: "linear-gradient(to right, #fff, #94a3b8)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            ...style,
        } as React.CSSProperties}
        {...props}
    />
));
DialogTitle.displayName = "DialogTitle";

const DialogDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(({ className, style, ...props }, ref) => (
    <p
        ref={ref}
        className={className}
        style={{
            color: "#94a3b8",
            fontSize: "0.95rem",
            lineHeight: "1.5",
            margin: 0,
            ...style,
        } as React.CSSProperties}
        {...props}
    />
));
DialogDescription.displayName = "DialogDescription";

export {
    Dialog,
    DialogPortal,
    DialogOverlay,
    DialogClose,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogFooter,
    DialogTitle,
    DialogDescription,
};
