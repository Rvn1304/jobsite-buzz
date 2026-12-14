import React, { useState, useEffect, createContext, useContext, ReactNode } from 'react';

interface CommandContextType {
    searchValue: string;
    setSearchValue: (value: string) => void;
    selectedIndex: number;
    setSelectedIndex: (index: number) => void;
}

const CommandContext = createContext<CommandContextType | undefined>(undefined);

function useCommand() {
    const context = useContext(CommandContext);
    if (!context) {
        throw new Error("useCommand must be used within a <Command />");
    }
    return context;
}

/**
 * Command
 * The root component for the command palette.
 */
const Command = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className = "", children, style, ...props }, ref) => {
    const [searchValue, setSearchValue] = useState("");
    const [selectedIndex, setSelectedIndex] = useState(0);

    return (
        <CommandContext.Provider value={{
            searchValue,
            setSearchValue,
            selectedIndex,
            setSelectedIndex
        }}>
            <div
                ref={ref}
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    width: '100%',
                    height: '100%',
                    overflow: 'hidden',
                    background: 'transparent',
                    ...style
                }}
                className={`command-root ${className}`}
                {...props}
            >
                {children}
            </div>
        </CommandContext.Provider>
    );
});
Command.displayName = "Command";

/**
 * CommandInput
 * A high-fidelity search input with glassmorphic styling.
 */
const CommandInput = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className = "", placeholder = "Type a command or search...", ...props }, ref) => {
    const { searchValue, setSearchValue } = useCommand();

    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '0 1rem'
        }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '0.75rem' }}>
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
            </svg>
            <input
                ref={ref}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder={placeholder}
                style={{
                    flex: 1,
                    height: '48px',
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    color: 'white',
                    fontSize: '0.9rem',
                    ...props.style
                }}
                className={`command-input ${className}`}
                {...props}
            />
        </div>
    );
});
CommandInput.displayName = "CommandInput";

/**
 * CommandList
 * Scrollable container for items.
 */
const CommandList = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className = "", children, ...props }, ref) => {
    return (
        <div
            ref={ref}
            style={{
                maxHeight: '350px',
                overflowY: 'auto',
                overflowX: 'hidden',
                padding: '0.5rem',
                ...props.style
            }}
            className={`command-list ${className}`}
            {...props}
        >
            {children}
        </div>
    );
});
CommandList.displayName = "CommandList";

/**
 * CommandEmpty
 * Displayed when no search results match.
 */
const CommandEmpty = ({ children = "No results found.", ...props }: React.HTMLAttributes<HTMLDivElement>) => {
    const { searchValue } = useCommand();

    return (
        <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b', fontSize: '0.9rem' }} {...props}>
            {children}
        </div>
    );
};

/**
 * CommandGroup
 * Sections for items.
 */
const CommandGroup = ({ heading, children, className = "", ...props }: { heading?: string, children: ReactNode, className?: string } & React.HTMLAttributes<HTMLDivElement>) => {
    return (
        <div style={{ marginBottom: '0.5rem' }} className={`command-group ${className}`} {...props}>
            {heading && (
                <div style={{
                    padding: '0.5rem 0.75rem',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    color: '#64748b',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                }}>
                    {heading}
                </div>
            )}
            {children}
        </div>
    );
};

/**
 * CommandItem
 * Individual command or result. Features signature hover effects.
 */
const CommandItem = React.forwardRef<HTMLDivElement, { onSelect?: () => void } & React.HTMLAttributes<HTMLDivElement>>(({ className = "", children, onSelect, style, ...props }, ref) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            ref={ref}
            onClick={onSelect}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                display: 'flex',
                alignItems: 'center',
                padding: '0.625rem 0.75rem',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '0.875rem',
                color: isHovered ? 'white' : '#cbd5e1',
                background: isHovered ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                transition: 'all 0.15s ease',
                gap: '0.75rem',
                ...style
            }}
            className={`command-item ${className}`}
            {...props}
        >
            {children}
        </div>
    );
});
CommandItem.displayName = "CommandItem";

const CommandShortcut = ({ children, className = "", ...props }: React.HTMLAttributes<HTMLSpanElement>) => {
    return (
        <span
            style={{
                marginLeft: 'auto',
                fontSize: '0.75rem',
                color: '#64748b',
                letterSpacing: '0.1em',
                background: 'rgba(255,255,255,0.05)',
                padding: '2px 6px',
                borderRadius: '4px',
                border: '1px solid rgba(255,255,255,0.1)'
            }}
            className={className}
            {...props}
        >
            {children}
        </span>
    );
};

const CommandSeparator = () => (
    <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', margin: '0.5rem -0.5rem' }} />
);

/**
 * CommandDialog
 * A floating command palette. Uses Global Overlay for high-end feel.
 */
interface CommandDialogProps {
    children: ReactNode;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

const CommandDialog = ({ children, open, onOpenChange }: CommandDialogProps) => {
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                onOpenChange(!open);
            }
            if (e.key === "Escape" && open) {
                onOpenChange(false);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [open, onOpenChange]);

    if (!open) return null;

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            display: 'flex',
            alignItems: 'start',
            justifyContent: 'center',
            paddingTop: '15vh',
            background: 'rgba(0,0,0,0.6)',
            backdropFilter: 'blur(8px)',
            animation: 'fadeIn 0.2s ease'
        }} onClick={() => onOpenChange(false)}>
            <div
                style={{
                    width: '100%',
                    maxWidth: '550px',
                    background: 'rgba(15, 23, 42, 0.85)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '16px',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                    overflow: 'hidden',
                    animation: 'scaleIn 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
                onClick={(e) => e.stopPropagation()}
            >
                <Command>{children}</Command>
            </div>
            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes scaleIn { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
            `}} />
        </div>
    );
};

export {
    Command,
    CommandDialog,
    CommandInput,
    CommandList,
    CommandEmpty,
    CommandGroup,
    CommandItem,
    CommandShortcut,
    CommandSeparator
};
