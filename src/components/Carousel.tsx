import React, { useState, useCallback, useEffect, useRef, createContext, useContext } from 'react';

const CarouselContext = createContext(null);

function useCarousel() {
    const context = useContext(CarouselContext);
    if (!context) {
        throw new Error("useCarousel must be used within a <Carousel />");
    }
    return context;
}

const Carousel = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { orientation?: "horizontal" | "vertical" }>(({
    orientation = "horizontal",
    className = "",
    children,
    style,
    ...props
}, ref) => {
    const carouselRef = useRef<HTMLDivElement>(null);
    const [canScrollPrev, setCanScrollPrev] = useState(false);
    const [canScrollNext, setCanScrollNext] = useState(false);

    const checkScroll = useCallback(() => {
        if (carouselRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
            setCanScrollPrev(scrollLeft > 5);
            setCanScrollNext(scrollLeft < scrollWidth - clientWidth - 5);
        }
    }, []);

    useEffect(() => {
        const ref = carouselRef.current;
        if (ref) {
            checkScroll();
            ref.addEventListener('scroll', checkScroll);
            window.addEventListener('resize', checkScroll);
            return () => {
                ref.removeEventListener('scroll', checkScroll);
                window.removeEventListener('resize', checkScroll);
            };
        }
    }, [checkScroll]);

    const scrollPrev = useCallback(() => {
        carouselRef.current?.scrollBy({
            left: -carouselRef.current.clientWidth,
            behavior: 'smooth'
        });
    }, []);

    const scrollNext = useCallback(() => {
        carouselRef.current?.scrollBy({
            left: carouselRef.current.clientWidth,
            behavior: 'smooth'
        });
    }, []);

    const handleKeyDown = useCallback((event: React.KeyboardEvent<HTMLDivElement>) => {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            scrollPrev();
        } else if (event.key === "ArrowRight") {
            event.preventDefault();
            scrollNext();
        }
    }, [scrollPrev, scrollNext]);

    return (
        <CarouselContext.Provider value={{
            carouselRef,
            orientation,
            scrollPrev,
            scrollNext,
            canScrollPrev,
            canScrollNext
        } as any}>
            <div
                ref={ref}
                onKeyDown={handleKeyDown}
                className={`carousel-container ${className}`}
                role="region"
                aria-roledescription="carousel"
                style={{ position: 'relative', width: '100%', ...style }}
                {...props}
            >
                {children}
            </div>
        </CarouselContext.Provider>
    );
});

const CarouselContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className = "", style, ...props }, ref) => {
    const { carouselRef } = useCarousel() as any;

    return (
        <div
            ref={carouselRef}
            style={{
                overflowX: 'auto',
                overflowY: 'hidden',
                display: 'flex',
                scrollSnapType: 'x mandatory',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
                scrollBehavior: 'smooth',
                ...style
            }}
            className={`carousel-content ${className}`}
            {...props}
        >
            <div
                ref={ref}
                style={{
                    display: 'flex',
                    width: '100%'
                }}
                {...props}
            />
        </div>
    );
});

const CarouselItem = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className = "", style, ...props }, ref) => {
    return (
        <div
            ref={ref}
            role="group"
            aria-roledescription="slide"
            style={{
                minWidth: '100%',
                scrollSnapAlign: 'start',
                flexShrink: 0,
                padding: '0 0.5rem',
                ...style
            }}
            className={`carousel-item ${className}`}
            {...props}
        />
    );
});

const CarouselPrevious = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(({ className = "", style, ...props }, ref) => {
    const { scrollPrev, canScrollPrev } = useCarousel() as any;

    return (
        <button
            ref={ref}
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            style={{
                position: 'absolute',
                left: '-3rem',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(8px)',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: canScrollPrev ? 'pointer' : 'not-allowed',
                opacity: canScrollPrev ? 1 : 0.3,
                transition: 'all 0.2s',
                zIndex: 10,
                ...style
            }}
            onMouseOver={e => { if (canScrollPrev) e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)' }}
            onMouseOut={e => { if (canScrollPrev) e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)' }}
            {...props}
        >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
            <span style={{ display: 'none' }}>Previous slide</span>
        </button>
    );
});

const CarouselNext = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(({ className = "", style, ...props }, ref) => {
    const { scrollNext, canScrollNext } = useCarousel() as any;

    return (
        <button
            ref={ref}
            onClick={scrollNext}
            disabled={!canScrollNext}
            style={{
                position: 'absolute',
                right: '-3rem',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(8px)',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: canScrollNext ? 'pointer' : 'not-allowed',
                opacity: canScrollNext ? 1 : 0.3,
                transition: 'all 0.2s',
                zIndex: 10,
                ...style
            }}
            onMouseOver={e => { if (canScrollNext) e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)' }}
            onMouseOut={e => { if (canScrollNext) e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)' }}
            {...props}
        >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
            <span style={{ display: 'none' }}>Next slide</span>
        </button>
    );
});

export { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext };
