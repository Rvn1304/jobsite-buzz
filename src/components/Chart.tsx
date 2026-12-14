import React, { createContext, useContext, useId, useMemo, forwardRef } from 'react';

// Context for Chart Config and Theme
const ChartContext = createContext<any>(null);

function useChart() {
    const context = useContext(ChartContext);
    if (!context) {
        throw new Error("useChart must be used within a <ChartContainer />");
    }
    return context;
}

interface ChartContainerProps extends React.HTMLAttributes<HTMLDivElement> {
    id?: string;
    config: any;
    children: React.ReactNode;
}

const ChartContainer = forwardRef<HTMLDivElement, ChartContainerProps>(({ id, className = "", children, config, style, ...props }, ref) => {
    const uniqueId = useId();
    const chartId = `chart-${id || uniqueId.replace(/:/g, "")}`;

    // Generate CSS variables for colors
    const chartStyles = useMemo(() => {
        const styles: Record<string, string> = {};
        Object.entries(config).forEach(([key, item]: [string, any]) => {
            if (item.color) {
                styles[`--color-${key}`] = item.color;
            }
        });
        return styles;
    }, [config]);

    return (
        <ChartContext.Provider value={{ config }}>
            <div
                id={chartId}
                ref={ref}
                data-chart={chartId}
                className={`chart-container ${className}`}
                style={{
                    display: 'flex',
                    aspectRatio: '16/9',
                    justifyContent: 'center',
                    fontSize: '12px',
                    position: 'relative',
                    width: '100%',
                    ...chartStyles,
                    ...(style as any)
                }}
                {...props}
            >
                <div style={{ width: '100%', height: '100%', position: 'relative' }}>
                    {children}
                </div>
            </div>
        </ChartContext.Provider>
    );
});
ChartContainer.displayName = "ChartContainer";

const ChartTooltip = ({ active, payload, label, content, ...props }: any) => {
    if (!active || !payload || payload.length === 0) return null;

    if (content) {
        return React.cloneElement(content, { active, payload, label, ...props });
    }

    return <ChartTooltipContent active={active} payload={payload} label={label} />;
};

const ChartTooltipContent = forwardRef<HTMLDivElement, any>(({
    active,
    payload,
    label,
    hideLabel = false,
    indicator = "dot",
    className = "",
    style,
    ...props
}, ref) => {
    const { config } = useChart();

    if (!active || !payload?.length) return null;

    return (
        <div
            ref={ref}
            style={{
                display: 'grid',
                minWidth: '8rem',
                gap: '0.375rem',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                background: 'rgba(15, 23, 42, 0.9)',
                backdropFilter: 'blur(12px)',
                padding: '0.75rem',
                fontSize: '0.75rem',
                color: 'white',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)',
                ...style
            }}
            className={`chart-tooltip-content ${className}`}
            {...props}
        >
            {!hideLabel && (
                <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>{label}</div>
            )}
            <div style={{ display: 'grid', gap: '0.375rem' }}>
                {payload.map((item: any, index: number) => {
                    const key = item.dataKey || item.name;
                    const itemConfig = config[key] || {};
                    const color = item.color || item.fill || item.stroke || 'var(--color-primary)';

                    return (
                        <div key={index} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                {indicator === "dot" && (
                                    <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: color }} />
                                )}
                                <span style={{ color: '#94a3b8' }}>{itemConfig.label || key}</span>
                            </div>
                            <span style={{ fontWeight: '700', fontFamily: 'monospace' }}>
                                {typeof item.value === 'number' ? item.value.toLocaleString() : item.value}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
});
ChartTooltipContent.displayName = "ChartTooltipContent";

const ChartLegend = ({ className = "", style, ...props }: any) => {
    const { config } = useChart();

    return (
        <div
            style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1rem',
                marginTop: '1rem',
                ...style
            }}
            className={`chart-legend ${className}`}
            {...props}
        >
            {Object.entries(config).map(([key, item]: [string, any]) => (
                <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', fontSize: '0.75rem', color: '#94a3b8' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: item.color || '#fff' }} />
                    <span>{item.label}</span>
                </div>
            ))}
        </div>
    );
};
ChartLegend.displayName = "ChartLegend";

const ChartStyle = ({ id, config }: any) => {
    return null;
};

export {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    ChartLegend,
    ChartStyle
};

