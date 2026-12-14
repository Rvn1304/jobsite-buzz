import React, { useState } from 'react';

interface CalendarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> {
    selectedDate: Date | null;
    onSelect: (date: Date) => void;
}

const Calendar = ({
    selectedDate,
    onSelect,
    className = "",
    style,
    ...props
}: CalendarProps) => {
    const today = new Date();
    const [viewDate, setViewDate] = useState(selectedDate || today);

    // Date Logic
    const currentMonth = viewDate.getMonth();
    const currentYear = viewDate.getFullYear();

    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay(); // 0 (Sun) to 6 (Sat)

    // Month name
    const monthName = viewDate.toLocaleString('default', { month: 'long' });

    const handlePrevMonth = () => {
        setViewDate(new Date(currentYear, currentMonth - 1, 1));
    };

    const handleNextMonth = () => {
        setViewDate(new Date(currentYear, currentMonth + 1, 1));
    };

    const isSelected = (day: number) => {
        if (!selectedDate) return false;
        return selectedDate.getDate() === day &&
            selectedDate.getMonth() === currentMonth &&
            selectedDate.getFullYear() === currentYear;
    };

    const isToday = (day: number) => {
        return today.getDate() === day &&
            today.getMonth() === currentMonth &&
            today.getFullYear() === currentYear;
    };

    // Styling
    const containerStyle: React.CSSProperties = {
        padding: '1.25rem',
        background: 'rgba(255, 255, 255, 0.03)',
        backdropFilter: 'blur(12px)',
        borderRadius: '16px',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        width: 'fit-content',
        color: 'white',
        boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
        ...style
    };

    const headerStyle: React.CSSProperties = {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '1.5rem',
        padding: '0 0.5rem'
    };

    const gridStyle: React.CSSProperties = {
        display: 'grid',
        gridTemplateColumns: 'repeat(7, 1fr)',
        gap: '4px',
        textAlign: 'center'
    };

    const dayNameStyle: React.CSSProperties = {
        fontSize: '0.75rem',
        fontWeight: '700',
        color: '#94a3b8',
        paddingBottom: '0.75rem',
        textTransform: 'uppercase',
        letterSpacing: '0.05em'
    };

    const navBtnStyle: React.CSSProperties = {
        background: 'rgba(255, 255, 255, 0.05)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        color: 'white',
        borderRadius: '8px',
        width: '32px',
        height: '32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        transition: 'all 0.2s'
    };

    const days = [];
    // Padding for first day of month
    for (let i = 0; i < firstDayOfMonth; i++) {
        days.push(<div key={`empty-${i}`} style={{ width: '40px', height: '40px' }} />);
    }

    // Days in month
    for (let d = 1; d <= daysInMonth; d++) {
        const selected = isSelected(d);
        const todayMark = isToday(d);

        days.push(
            <div
                key={d}
                onClick={() => onSelect && onSelect(new Date(currentYear, currentMonth, d))}
                style={{
                    width: '40px',
                    height: '40px',
                    lineHeight: '40px',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    fontWeight: selected ? 'bold' : '500',
                    transition: 'all 0.2s',
                    background: selected ? 'linear-gradient(45deg, #4ade80, #3b82f6)' :
                        todayMark ? 'rgba(74, 222, 128, 0.1)' : 'transparent',
                    border: todayMark && !selected ? '1px solid rgba(74, 222, 128, 0.3)' : '1px solid transparent',
                    color: selected ? 'white' : todayMark ? '#4ade80' : 'inherit',
                } as React.CSSProperties}
                onMouseOver={e => {
                    if (!selected) e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                }}
                onMouseOut={e => {
                    if (!selected) e.currentTarget.style.background = todayMark ? 'rgba(74, 222, 128, 0.1)' : 'transparent';
                }}
            >
                {d}
            </div>
        );
    }

    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
        <div style={containerStyle} className={className} {...props}>
            <div style={headerStyle}>
                <button
                    onClick={handlePrevMonth}
                    style={navBtnStyle}
                    onMouseOver={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'}
                    onMouseOut={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'}
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                </button>
                <div style={{ fontWeight: '700', fontSize: '1.1rem', letterSpacing: '-0.01em' }}>
                    {monthName} <span style={{ color: '#94a3b8', fontWeight: '400' }}>{currentYear}</span>
                </div>
                <button
                    onClick={handleNextMonth}
                    style={navBtnStyle}
                    onMouseOver={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'}
                    onMouseOut={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'}
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
                </button>
            </div>
            <div style={gridStyle}>
                {dayNames.map(name => (
                    <div key={name} style={dayNameStyle}>{name}</div>
                ))}
                {days}
            </div>
        </div>
    );
};

export { Calendar };
