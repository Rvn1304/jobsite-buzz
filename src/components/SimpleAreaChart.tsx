import React from 'react';

/**
 * SimpleAreaChart
 * A zero-dependency SVG Area Chart component for high-fidelity data visualization.
 * Features smooth curves, gradient fills, and interactive data points.
 */
const SimpleAreaChart = ({ data, dataKey, color = "#4ade80", height = 200 }) => {
    if (!data || data.length === 0) return null;

    const maxVal = Math.max(...data.map(d => d[dataKey]));
    const padding = 20;
    const width = 1000; // Fixed SVG coordinate space
    const chartHeight = height - (padding * 2);

    // Calculate points
    const points = data.map((d, i) => {
        const x = (i / (data.length - 1)) * width;
        const y = height - padding - (d[dataKey] / maxVal) * chartHeight;
        return { x, y };
    });

    // Generate Path (Cubic Bezier for smoothness)
    const generatePath = () => {
        let path = `M ${points[0].x} ${points[0].y}`;
        for (let i = 0; i < points.length - 1; i++) {
            const curr = points[i];
            const next = points[i + 1];
            const cp1x = curr.x + (next.x - curr.x) / 2;
            path += ` C ${cp1x} ${curr.y}, ${cp1x} ${next.y}, ${next.x} ${next.y}`;
        }
        return path;
    };

    const areaPath = `${generatePath()} L ${points[points.length - 1].x} ${height} L ${points[0].x} ${height} Z`;
    const linePath = generatePath();

    return (
        <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: '100%', overflow: 'visible' }} preserveAspectRatio="none">
            <defs>
                <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={color} stopOpacity="0.3" />
                    <stop offset="100%" stopColor={color} stopOpacity="0" />
                </linearGradient>
            </defs>

            {/* Grid Lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((p, i) => (
                <line
                    key={i}
                    x1="0"
                    y1={padding + p * chartHeight}
                    x2={width}
                    y2={padding + p * chartHeight}
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="1"
                />
            ))}

            {/* Area Fill */}
            <path d={areaPath} fill="url(#areaGradient)" />

            {/* Main Line */}
            <path
                d={linePath}
                fill="none"
                stroke={color}
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ filter: `drop-shadow(0 0 8px ${color}44)` }}
            />

            {/* Interaction Points */}
            {points.map((p, i) => (
                <g key={i}>
                    <circle
                        cx={p.x}
                        cy={p.y}
                        r="4"
                        fill="#0f172a"
                        stroke={color}
                        strokeWidth="2"
                    />
                </g>
            ))}
        </svg>
    );
};

export default SimpleAreaChart;
