import React, { useState, createContext, useContext, ReactNode } from 'react';
import ReactDOM from 'react-dom';

interface AlertDialogContextType {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

const AlertDialogContext = createContext<AlertDialogContextType | undefined>(undefined);

const AlertDialog = ({ children }: { children: ReactNode }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <AlertDialogContext.Provider value={{ isOpen, setIsOpen }}>
            {children}
        </AlertDialogContext.Provider>
    );
};

interface AlertDialogTriggerProps {
    children: ReactNode;
    asChild?: boolean;
}

const AlertDialogTrigger = ({ children, asChild }: AlertDialogTriggerProps) => {
    const context = useContext(AlertDialogContext);
    if (!context) throw new Error("AlertDialog components must be used within AlertDialog");
    const { setIsOpen } = context;

    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault();
        setIsOpen(true);
    };

    if (asChild && React.isValidElement(children)) {
        return React.cloneElement(children as React.ReactElement<any>, { onClick: handleClick });
    }

    return <div onClick={handleClick} style={{ cursor: 'pointer', display: 'inline-block' }}>{children}</div>;
};

const AlertDialogPortal = ({ children }: { children: ReactNode }) => {
    if (typeof document === 'undefined') return null;
    return ReactDOM.createPortal(children, document.body);
};

const AlertDialogOverlay = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
    const context = useContext(AlertDialogContext);
    if (!context) return null;
    const { isOpen, setIsOpen } = context;
    if (!isOpen) return null;

    return (
        <div
            onClick={() => setIsOpen(false)}
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 2000,
                background: 'rgba(0, 0, 0, 0.85)',
                backdropFilter: 'blur(10px)',
                animation: 'fadeInDialog 0.3s ease-out'
            }}
            {...props}
        />
    );
};

const AlertDialogContent = ({ children, style, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
    const context = useContext(AlertDialogContext);
    if (!context) return null;
    const { isOpen } = context;
    if (!isOpen) return null;

    return (
        <AlertDialogPortal>
            <AlertDialogOverlay />
            <div
                style={{
                    position: 'fixed',
                    left: '50%',
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 2001,
                    width: '90%',
                    maxWidth: '500px',
                    padding: '2.5rem',
                    background: 'rgba(30, 41, 59, 0.6)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '24px',
                    boxShadow: '0 25px 70px -12px rgba(0, 0, 0, 0.7)',
                    color: 'white',
                    animation: 'zoomInDialog 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    ...style
                }}
                {...props}
            >
                {/* Visual Glow */}
                <div style={{
                    position: 'absolute',
                    top: '-50px',
                    left: '-50px',
                    width: '100px',
                    height: '100px',
                    background: 'rgba(99, 102, 241, 0.2)',
                    filter: 'blur(40px)',
                    borderRadius: '50%',
                    zIndex: -1
                }} />

                {children}
            </div>
        </AlertDialogPortal>
    );
};

const AlertDialogHeader = ({ children, style, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
    <div style={{ marginBottom: '1.5rem', textAlign: 'left', ...style }} {...props}>
        {children}
    </div>
);

const AlertDialogFooter = ({ children, style, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
    <div style={{
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '1rem',
        marginTop: '2.5rem',
        flexWrap: 'wrap-reverse',
        ...style
    }} {...props}>
        {children}
    </div>
);

const AlertDialogTitle = ({ children, style, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 style={{
        fontSize: '1.7rem',
        fontWeight: '900',
        margin: '0 0 0.75rem 0',
        background: 'linear-gradient(to right, #fff, #94a3b8)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        ...style
    }} {...props}>
        {children}
    </h3>
);

const AlertDialogDescription = ({ children, style, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p style={{
        color: '#94a3b8',
        fontSize: '1.05rem',
        lineHeight: '1.6',
        margin: 0,
        ...style
    }} {...props}>
        {children}
    </p>
);

interface AlertDialogActionProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
}

const AlertDialogAction = ({ children, onClick, style, ...props }: AlertDialogActionProps) => {
    const context = useContext(AlertDialogContext);
    const handleAction = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (onClick) onClick(e);
        context?.setIsOpen(false);
    };
    return (
        <button
            className="btn-primary"
            onClick={handleAction}
            style={{
                padding: '0.75rem 2rem',
                borderRadius: '12px',
                fontSize: '1rem',
                ...style
            }}
            {...props}
        >
            {children}
        </button>
    );
};

const AlertDialogCancel = ({ children, style, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) => {
    const context = useContext(AlertDialogContext);
    return (
        <button
            onClick={() => context?.setIsOpen(false)}
            style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: 'white',
                padding: '0.75rem 2rem',
                borderRadius: '12px',
                cursor: 'pointer',
                fontWeight: '600',
                transition: 'all 0.2s',
                fontSize: '1rem',
                ...style
            }}
            onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
            onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
            {...props}
        >
            {children || 'Cancel'}
        </button>
    );
};

export {
    AlertDialog,
    AlertDialogPortal,
    AlertDialogOverlay,
    AlertDialogTrigger,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogFooter,
    AlertDialogTitle,
    AlertDialogDescription,
    AlertDialogAction,
    AlertDialogCancel,
};
