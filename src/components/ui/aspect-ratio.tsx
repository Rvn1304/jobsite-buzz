import React from 'react';

const AspectRatio = ({ ratio = 16 / 9, children, style, ...props }) => {
    return (
        <div
            style={{
                position: 'relative',
                width: '100%',
                // Using the modern CSS aspect-ratio property for maximum performance
                aspectRatio: `${ratio}`,
                overflow: 'hidden',
                borderRadius: 'inherit', // Inherit from parent container if applicable
                ...style
            }}
            {...props}
        >
            <div
                style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    bottom: 0,
                    left: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}
            >
                {children}
            </div>
        </div>
    );
};

export { AspectRatio };
