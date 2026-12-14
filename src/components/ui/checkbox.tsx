import React, { useState } from 'react';

interface CheckboxProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
    checked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
    defaultChecked?: boolean;
    disabled?: boolean;
}

/**
 * Checkbox
 * A premium, zero-dependency checkbox component.
 * Replicates the Radix UI API (checked/onCheckedChange) with a signature 
 * glassmorphic aesthetic and high-fidelity interactive animations.
 */
const Checkbox = React.forwardRef<HTMLDivElement, CheckboxProps>(({
    className = "",
    checked: controlledChecked,
    onCheckedChange,
    defaultChecked = false,
    disabled = false,
    style,
    ...props
}, ref) => {
    const [internalChecked, setInternalChecked] = useState(defaultChecked);
    const isControlled = controlledChecked !== undefined;
    const isChecked = isControlled ? controlledChecked : internalChecked;

    const handleToggle = (e: React.MouseEvent | React.KeyboardEvent) => {
        if (disabled) return;
        const newValue = !isChecked;
        if (!isControlled) {
            setInternalChecked(newValue);
        }
        if (onCheckedChange) {
            onCheckedChange(newValue);
        }
    };

    return (
        <div
            ref={ref}
            onClick={handleToggle}
            role="checkbox"
            aria-checked={isChecked}
            tabIndex={disabled ? -1 : 0}
            onKeyDown={(e) => (e.key === ' ' || e.key === 'Enter') && handleToggle(e)}
            style={{
                width: '18px',
                height: '18px',
                borderRadius: '4px',
                border: isChecked
                    ? '1.5px solid transparent'
                    : '1.5px solid rgba(255, 255, 255, 0.2)',
                background: isChecked
                    ? 'linear-gradient(45deg, #4ade80, #3b82f6)'
                    : 'rgba(255, 255, 255, 0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: disabled ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                opacity: disabled ? 0.5 : 1,
                boxShadow: isChecked ? '0 0 10px rgba(74, 222, 128, 0.3)' : 'none',
                flexShrink: 0,
                outline: 'none',
                ...style
            } as React.CSSProperties}
            onFocus={(e) => e.currentTarget.style.borderColor = '#4ade80'}
            onBlur={(e) => e.currentTarget.style.borderColor = isChecked ? 'transparent' : 'rgba(255, 255, 255, 0.2)'}
            className={`checkbox ${className}`}
            {...props}
        >
            <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                    opacity: isChecked ? 1 : 0,
                    transform: isChecked ? 'scale(1)' : 'scale(0.5)',
                    transition: 'all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                }}
            >
                <polyline points="20 6 9 17 4 12" />
            </svg>
        </div>
    );
});

Checkbox.displayName = "Checkbox";

export { Checkbox };
