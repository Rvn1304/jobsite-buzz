import React, { useState, createContext, useContext, ReactNode } from 'react';

interface AvatarContextProps {
    hasError: boolean;
    setHasError: (value: boolean) => void;
}

const AvatarContext = createContext<AvatarContextProps | undefined>(undefined);

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
    children?: ReactNode;
}

const Avatar = ({ children, style, className = "", ...props }: AvatarProps) => {
    const [hasError, setHasError] = useState(false);

    return (
        <AvatarContext.Provider value={{ hasError, setHasError }}>
            <div
                className={className}
                style={{
                    position: 'relative',
                    display: 'flex',
                    height: '40px',
                    width: '40px',
                    flexShrink: 0,
                    overflow: 'hidden',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    ...style
                }}
                {...props}
            >
                {children}
            </div>
        </AvatarContext.Provider>
    );
};

interface AvatarImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
    src?: string;
}

const AvatarImage = ({ src, alt = "", style, className = "", ...props }: AvatarImageProps) => {
    const context = useContext(AvatarContext);
    if (!context) throw new Error("AvatarImage must be used within an Avatar");
    const { hasError, setHasError } = context;

    if (hasError) return null;

    return (
        <img
            src={src}
            alt={alt}
            onError={() => setHasError(true)}
            className={className}
            style={{
                aspectRatio: '1/1',
                height: '100%',
                width: '100%',
                objectFit: 'cover',
                ...style
            }}
            {...props}
        />
    );
};

interface AvatarFallbackProps extends React.HTMLAttributes<HTMLDivElement> {
    children?: ReactNode;
}

const AvatarFallback = ({ children, style, className = "", ...props }: AvatarFallbackProps) => {
    const context = useContext(AvatarContext);
    // Fallback doesn't strictly NEED the context but it's good for consistency
    
    return (
        <div
            className={className}
            style={{
                display: 'flex',
                height: '100%',
                width: '100%',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.1) 100%)',
                color: '#94a3b8',
                fontSize: '0.875rem',
                fontWeight: '600',
                textTransform: 'uppercase',
                ...style
            }}
            {...props}
        >
            {children}
        </div>
    );
};

export { Avatar, AvatarImage, AvatarFallback };
