import React, { useState, useEffect, useRef, useCallback, createContext, useContext, ReactNode } from 'react';
import ReactDOM from 'react-dom';

interface ContextMenuContextType {
    isVisible: boolean;
    setIsVisible: (visible: boolean) => void;
    position: { x: number; y: number };
    setPosition: (pos: { x: number; y: number }) => void;
    activeTrigger: HTMLElement | null;
    setActiveTrigger: (trigger: HTMLElement | null) => void;
}

const ContextMenuContext = createContext<ContextMenuContextType | undefined>(undefined);

/**
 * ContextMenu Root
 */
export const ContextMenu = ({ children }: { children: ReactNode }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [activeTrigger, setActiveTrigger] = useState<HTMLElement | null>(null);

    const closeMenu = useCallback(() => setIsVisible(false), []);

    useEffect(() => {
        if (isVisible) {
            window.addEventListener('click', closeMenu);
            window.addEventListener('scroll', closeMenu);
            window.addEventListener('resize', closeMenu);
        }
        return () => {
            window.removeEventListener('click', closeMenu);
            window.removeEventListener('scroll', closeMenu);
            window.removeEventListener('resize', closeMenu);
        };
    }, [isVisible, closeMenu]);

    return (
        <ContextMenuContext.Provider value={{
            isVisible,
            setIsVisible,
            position,
            setPosition,
            activeTrigger,
            setActiveTrigger
        }}>
            {children}
        </ContextMenuContext.Provider>
    );
};

/**
 * ContextMenuTrigger
 */
export const ContextMenuTrigger = ({ children, className = "", style, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
    const context = useContext(ContextMenuContext);
    const triggerRef = useRef<HTMLDivElement>(null);

    // Guard clause after hooks
    if (!context) throw new Error("ContextMenuTrigger must be used within ContextMenu");

    const { setIsVisible, setPosition, setActiveTrigger } = context;

    const handleContextMenu = (e: React.MouseEvent) => {
        e.preventDefault();
        setPosition({ x: e.clientX, y: e.clientY });
        setIsVisible(true);
        setActiveTrigger(triggerRef.current);
    };

    return (
        <div
            ref={triggerRef}
            onContextMenu={handleContextMenu}
            className={`context-menu-trigger ${className}`}
            style={{ display: 'inline-block', ...style } as React.CSSProperties}
            {...props}
        >
            {children}
        </div>
    );
};

/**
 * ContextMenuContent
 */
export const ContextMenuContent = ({ children, className = "", style, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
    const context = useContext(ContextMenuContext);
    const menuRef = useRef<HTMLDivElement>(null);
    // Initialize state with default values if context is null, though we'll return null anyway
    const [adjustedPosition, setAdjustedPosition] = useState({ x: 0, y: 0 });

    if (!context) return null;
    const { isVisible, position } = context;

    useEffect(() => {
        if (isVisible && menuRef.current) {
            const menuRect = menuRef.current.getBoundingClientRect();
            let { x, y } = position;

            if (x + menuRect.width > window.innerWidth) {
                x = window.innerWidth - menuRect.width - 10;
            }
            if (y + menuRect.height > window.innerHeight) {
                y = window.innerHeight - menuRect.height - 10;
            }

            setAdjustedPosition({ x, y });
        } else if (isVisible) {
            setAdjustedPosition(position);
        }
    }, [isVisible, position]);

    if (!isVisible) return null;

    return ReactDOM.createPortal(
        <div
            ref={menuRef}
            className={`context-menu-content ${className}`}
            style={{
                position: 'fixed',
                top: adjustedPosition.y,
                left: adjustedPosition.x,
                zIndex: 10000,
                minWidth: '10rem',
                padding: '0.25rem',
                background: 'rgba(15, 23, 42, 0.85)',
                backdropFilter: 'blur(16px) saturate(180%)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '12px',
                boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255,255,255,0.05)',
                animation: 'contextMenuIn 0.15s cubic-bezier(0.16, 1, 0.3, 1)',
                color: '#e2e8f0',
                ...style
            } as React.CSSProperties}
            onContextMenu={(e) => e.preventDefault()}
            onClick={(e) => e.stopPropagation()}
            {...props}
        >
            {children}
            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes contextMenuIn {
                    from { opacity: 0; transform: scale(0.95) translateY(-5px); }
                    to { opacity: 1; transform: scale(1) translateY(0); }
                }
            `}} />
        </div>,
        document.body
    );
};

/**
 * ContextMenuItem
 */
interface ContextMenuItemProps extends React.HTMLAttributes<HTMLDivElement> {
    disabled?: boolean;
    inset?: boolean;
}

export const ContextMenuItem = ({ children, onClick, disabled, className = "", style, inset, ...props }: ContextMenuItemProps) => {
    const context = useContext(ContextMenuContext);
    const [isHovered, setIsHovered] = useState(false);

    const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (disabled) return;
        context?.setIsVisible(false);
        if (onClick) onClick(e);
    };

    return (
        <div
            className={`context-menu-item ${className}`}
            onMouseEnter={() => !disabled && setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={handleClick}
            style={{
                display: 'flex',
                alignItems: 'center',
                padding: '0.5rem 0.75rem',
                paddingLeft: inset ? '2rem' : '0.75rem',
                fontSize: '0.875rem',
                borderRadius: '6px',
                cursor: disabled ? 'not-allowed' : 'pointer',
                opacity: disabled ? 0.5 : 1,
                background: isHovered ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                color: isHovered ? 'white' : 'inherit',
                transition: 'all 0.15s ease',
                outline: 'none',
                position: 'relative',
                userSelect: 'none',
                ...style
            } as React.CSSProperties}
            {...props}
        >
            {children}
        </div>
    );
};

/**
 * ContextMenuLabel
 */
export const ContextMenuLabel = ({ children, className = "", style, inset, ...props }: ContextMenuItemProps) => (
    <div
        className={`context-menu-label ${className}`}
        style={{
            padding: '0.5rem 0.75rem',
            paddingLeft: inset ? '2rem' : '0.75rem',
            fontSize: '0.75rem',
            fontWeight: '600',
            color: '#94a3b8',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            ...style
        } as React.CSSProperties}
        {...props}
    >
        {children}
    </div>
);

/**
 * ContextMenuSeparator
 */
export const ContextMenuSeparator = ({ className = "", style, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
    <div
        className={`context-menu-separator ${className}`}
        style={{
            height: '1px',
            background: 'rgba(255, 255, 255, 0.1)',
            margin: '0.25rem -0.25rem',
            ...style
        } as React.CSSProperties}
        {...props}
    />
);

/**
 * ContextMenuShortcut
 */
export const ContextMenuShortcut = ({ children, className = "", style, ...props }: React.HTMLAttributes<HTMLSpanElement>) => (
    <span
        className={`context-menu-shortcut ${className}`}
        style={{
            marginLeft: 'auto',
            fontSize: '0.75rem',
            color: '#64748b',
            letterSpacing: '0.1em',
            ...style
        } as React.CSSProperties}
        {...props}
    >
        {children}
    </span>
);

/**
 * ContextMenuCheckboxItem
 */
interface ContextMenuCheckboxItemProps extends ContextMenuItemProps {
    checked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
}

export const ContextMenuCheckboxItem = ({ children, checked, onCheckedChange, disabled, ...props }: ContextMenuCheckboxItemProps) => {
    return (
        <ContextMenuItem
            onClick={() => onCheckedChange && onCheckedChange(!checked)}
            disabled={disabled}
            inset
            {...props}
        >
            <span style={{
                position: 'absolute',
                left: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: checked ? 1 : 0,
                transform: checked ? 'scale(1)' : 'scale(0.8)',
                transition: 'all 0.15s ease'
            } as React.CSSProperties}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
            </span>
            {children}
        </ContextMenuItem>
    );
};

/**
 * ContextMenuRadioGroup and Item
 */
interface ContextMenuRadioGroupProps {
    children: ReactNode;
    value?: string;
    onValueChange?: (value: string) => void;
}

export const ContextMenuRadioGroup = ({ children, value, onValueChange }: ContextMenuRadioGroupProps) => (
    <div className="context-menu-radio-group">
        {React.Children.map(children, child => {
            if (React.isValidElement(child)) {
                const childElement = child as React.ReactElement<any>;
                return React.cloneElement(childElement, {
                    checked: childElement.props.value === value,
                    onClick: () => onValueChange && onValueChange(childElement.props.value)
                });
            }
            return child;
        })}
    </div>
);

export const ContextMenuRadioItem = ({ children, checked, ...props }: ContextMenuCheckboxItemProps & { value?: string }) => (
    <ContextMenuItem inset {...props}>
        <span style={{
            position: 'absolute',
            left: '0.75rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: checked ? 1 : 0,
            transform: checked ? 'scale(1)' : 'scale(0.8)',
            transition: 'all 0.15s ease'
        } as React.CSSProperties}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'currentColor' }} />
        </span>
        {children}
    </ContextMenuItem>
);

/**
 * ContextMenuSub Context
 */
interface ContextMenuSubContextType {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
}

const ContextMenuSubContext = createContext<ContextMenuSubContextType | undefined>(undefined);

export const ContextMenuSub = ({ children }: { children: ReactNode }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <ContextMenuSubContext.Provider value={{ isOpen, setIsOpen }}>
            <div style={{ position: 'relative' }}>
                {children}
            </div>
        </ContextMenuSubContext.Provider>
    );
};

export const ContextMenuSubTrigger = ({ children, className = "", style, inset, ...props }: ContextMenuItemProps) => {
    const context = useContext(ContextMenuSubContext);
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className={`context-menu-sub-trigger ${className}`}
            onMouseEnter={() => {
                setIsHovered(true);
                context?.setIsOpen(true);
            }}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                display: 'flex',
                alignItems: 'center',
                padding: '0.5rem 0.75rem',
                paddingLeft: inset ? '2rem' : '0.75rem',
                fontSize: '0.875rem',
                borderRadius: '6px',
                cursor: 'pointer',
                background: isHovered ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                color: isHovered ? 'white' : 'inherit',
                transition: 'all 0.15s ease',
                userSelect: 'none',
                ...style
            } as React.CSSProperties}
            {...props}
        >
            {children}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 'auto', opacity: 0.5 }}>
                <polyline points="9 18 15 12 9 6" />
            </svg>
        </div>
    );
};

export const ContextMenuSubContent = ({ children, className = "", style, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
    const context = useContext(ContextMenuSubContext);
    if (!context) return null;
    const { isOpen, setIsOpen } = context;
    const subRef = useRef<HTMLDivElement>(null);

    if (!isOpen) return null;

    return (
        <div
            ref={subRef}
            className={`context-menu-sub-content ${className}`}
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
            style={{
                position: 'absolute',
                left: '100%',
                top: '-4px',
                minWidth: '10rem',
                padding: '0.25rem',
                background: 'rgba(15, 23, 42, 0.95)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '12px',
                boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.5)',
                zIndex: 10001,
                marginLeft: '4px',
                animation: 'contextMenuIn 0.15s cubic-bezier(0.16, 1, 0.3, 1)',
                ...style
            } as React.CSSProperties}
            {...props}
        >
            {children}
        </div>
    );
};

export const ContextMenuGroup = ({ children }: { children: ReactNode }) => <div className="context-menu-group">{children}</div>;
export const ContextMenuPortal = ({ children }: { children: ReactNode }) => <>{children}</>;

