import * as React from "react";
import ReactDOM from "react-dom";
import { cn } from "@/lib/utils";

interface MenubarContextProps {
    value: string | null;
    setValue: (value: string | null) => void;
}

const MenubarContext = React.createContext<MenubarContextProps | null>(null);

interface MenubarMenuContextProps {
    value: string;
    isOpen: boolean;
    setIsOpen: (value: boolean) => void;
}

const MenubarMenuContext = React.createContext<MenubarMenuContextProps | null>(null);

const Menubar = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, children, ...props }, ref) => {
    const [value, setValue] = React.useState<string | null>(null);

    return (
        <MenubarContext.Provider value={{ value, setValue }}>
            <div
                ref={ref}
                className={cn("flex h-12 items-center space-x-1 rounded-xl border border-white/10 bg-white/5 p-1", className)}
                style={{ backdropFilter: 'blur(12px) saturate(180%)' }}
                {...props}
            >
                {children}
            </div>
        </MenubarContext.Provider>
    );
});
Menubar.displayName = "Menubar";

interface MenubarMenuProps {
    children: React.ReactNode;
    value?: string;
}

const MenubarMenu = ({ children, value: menuValue }: MenubarMenuProps) => {
    const generatedId = React.useId();
    const value = menuValue || generatedId;
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <MenubarMenuContext.Provider value={{ value, isOpen, setIsOpen }}>
            {children}
        </MenubarMenuContext.Provider>
    );
};

const MenubarTrigger = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(({ className, ...props }, ref) => {
    const rootContext = React.useContext(MenubarContext);
    const menuContext = React.useContext(MenubarMenuContext);
    
    if (!rootContext || !menuContext) throw new Error("MenubarTrigger must be used within Menubar and MenubarMenu");
    
    const { value: rootValue, setValue: setRootValue } = rootContext;
    const { value, setIsOpen } = menuContext;

    const isActive = rootValue === value;

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (isActive) {
            setRootValue(null);
            setIsOpen(false);
        } else {
            setRootValue(value);
            setIsOpen(true);
        }
        if (props.onClick) props.onClick(e);
    };

    const handleMouseEnter = () => {
        if (rootValue !== null && rootValue !== value) {
            setRootValue(value);
            setIsOpen(true);
        }
    };

    return (
        <button
            ref={ref}
            type="button"
            role="menuitem"
            onClick={handleClick}
            onMouseEnter={handleMouseEnter}
            data-state={isActive ? "open" : "closed"}
            className={cn(
                "flex cursor-default select-none items-center rounded-lg px-3 py-1.5 text-sm font-medium outline-none transition-all",
                isActive ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5 hover:text-white",
                className
            )}
            {...props}
        />
    );
});
MenubarTrigger.displayName = "MenubarTrigger";

const MenubarPortal = ({ children }: { children: React.ReactNode }) => {
    if (typeof document === "undefined") return null;
    return ReactDOM.createPortal(children, document.body);
};

interface MenubarContentProps extends React.HTMLAttributes<HTMLDivElement> {
    align?: "start" | "center" | "end";
    sideOffset?: number;
    alignOffset?: number;
}

const MenubarContent = React.forwardRef<HTMLDivElement, MenubarContentProps>(({ className, align = "start", sideOffset = 8, alignOffset = 0, style, children, ...props }, ref) => {
    const rootContext = React.useContext(MenubarContext);
    const menuContext = React.useContext(MenubarMenuContext);
    
    if (!rootContext || !menuContext) return null;
    
    const { value: rootValue } = rootContext;
    const { value } = menuContext;

    const isActive = rootValue === value;

    if (!isActive) return null;

    return (
        <MenubarPortal>
            <div
                ref={ref}
                style={{
                    position: 'fixed',
                    zIndex: 6000,
                    minWidth: '12rem',
                    padding: '0.25rem',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    background: 'rgba(15, 23, 42, 0.85)',
                    backdropFilter: 'blur(20px) saturate(180%)',
                    boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05)',
                    color: 'white',
                    animation: 'menubarIn 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                    marginTop: sideOffset,
                    ...style
                }}
                className={cn("menubar-content", className)}
                {...props}
            >
                {children}
                <style dangerouslySetInnerHTML={{
                    __html: `
            @keyframes menubarIn {
              from { opacity: 0; transform: translateY(-4px) scale(0.98); }
              to { opacity: 1; transform: translateY(0) scale(1); }
            }
          `
                }} />
            </div>
        </MenubarPortal>
    );
});
MenubarContent.displayName = "MenubarContent";

interface MenubarItemProps extends React.HTMLAttributes<HTMLDivElement> {
    inset?: boolean;
    disabled?: boolean;
}

const MenubarItem = React.forwardRef<HTMLDivElement, MenubarItemProps>(({ className, inset, disabled, ...props }, ref) => {
    const rootContext = React.useContext(MenubarContext);
    return (
        <div
            ref={ref}
            role="menuitem"
            onClick={(e) => {
                if (disabled) return;
                if (props.onClick) props.onClick(e);
                if (rootContext) rootContext.setValue(null);
            }}
            className={cn(
                "relative flex cursor-default select-none items-center rounded-lg px-2 py-1.5 text-sm outline-none transition-colors",
                disabled ? "pointer-events-none opacity-50" : "hover:bg-white/10 text-white/90 hover:text-white",
                inset && "pl-8",
                className
            )}
            {...props}
        />
    );
});
MenubarItem.displayName = "MenubarItem";

interface MenubarLabelProps extends React.HTMLAttributes<HTMLDivElement> {
    inset?: boolean;
}

const MenubarLabel = React.forwardRef<HTMLDivElement, MenubarLabelProps>(({ className, inset, ...props }, ref) => (
    <div
        ref={ref}
        className={cn("px-2 py-1.5 text-sm font-semibold text-white/50", inset && "pl-8", className)}
        {...props}
    />
));
MenubarLabel.displayName = "MenubarLabel";

const MenubarSeparator = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
    <div
        ref={ref}
        className={cn("-mx-1 my-1 h-px bg-white/10", className)}
        {...props}
    />
));
MenubarSeparator.displayName = "MenubarSeparator";

const MenubarShortcut = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => (
    <span
        className={cn("ml-auto text-xs tracking-widest text-white/40", className)}
        {...props}
    />
);
MenubarShortcut.displayName = "MenubarShortcut";

// Stub implementations
const MenubarGroup = ({ children }: { children: React.ReactNode }) => <>{children}</>;
const MenubarSub = ({ children }: { children: React.ReactNode }) => <>{children}</>;
const MenubarSubTrigger = ({ children }: { children: React.ReactNode }) => <>{children}</>;
const MenubarSubContent = ({ children }: { children: React.ReactNode }) => <>{children}</>;
const MenubarCheckboxItem = ({ children }: { children: React.ReactNode }) => <>{children}</>;
const MenubarRadioGroup = ({ children }: { children: React.ReactNode }) => <>{children}</>;
const MenubarRadioItem = ({ children }: { children: React.ReactNode }) => <>{children}</>;

export {
    Menubar,
    MenubarMenu,
    MenubarTrigger,
    MenubarContent,
    MenubarItem,
    MenubarSeparator,
    MenubarLabel,
    MenubarCheckboxItem,
    MenubarRadioGroup,
    MenubarRadioItem,
    MenubarPortal,
    MenubarSubContent,
    MenubarSubTrigger,
    MenubarGroup,
    MenubarSub,
    MenubarShortcut,
};
