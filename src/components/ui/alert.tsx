import React from 'react';

interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: "default" | "destructive";
}

const Alert = ({ children, variant = "default", className = "", style, ...props }: AlertProps) => {
    const isDestructive = variant === "destructive";

    const alertStyle: React.CSSProperties = {
        position: 'relative',
        width: '100%',
        borderRadius: '12px',
        padding: '1rem 1rem 1rem 3.5rem',
        background: isDestructive ? 'rgba(239, 68, 68, 0.1)' : 'rgba(255, 255, 255, 0.05)',
        border: '1px solid',
        borderColor: isDestructive ? 'rgba(239, 68, 68, 0.2)' : 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(8px)',
        color: isDestructive ? '#fca5a5' : '#e2e8f0',
        marginBottom: '1rem',
        display: 'flex',
        flexDirection: 'column',
        ...style
    };

    const iconBoxStyle: React.CSSProperties = {
        position: 'absolute',
        left: '1.2rem',
        top: '1.2rem',
        color: isDestructive ? '#ef4444' : '#60a5fa'
    };

    return (
        <div role="alert" style={alertStyle} className={className} {...props}>
            <div style={iconBoxStyle}>
                {isDestructive ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>
                )}
            </div>
            {children}
        </div>
    );
};

const AlertTitle = ({ children, style, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h5 style={{
        fontSize: '1rem',
        fontWeight: '700',
        margin: '0 0 0.25rem 0',
        letterSpacing: '-0.01em',
        color: 'inherit',
        ...style
    } as React.CSSProperties} {...props}>
        {children}
    </h5>
);

const AlertDescription = ({ children, style, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
    <div style={{
        fontSize: '0.875rem',
        lineHeight: '1.5',
        opacity: 0.9,
        color: 'inherit',
        ...style
    } as React.CSSProperties} {...props}>
        {children}
    </div>
);

export { Alert, AlertTitle, AlertDescription };
