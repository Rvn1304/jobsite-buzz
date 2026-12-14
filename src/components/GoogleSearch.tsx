import React, { useEffect } from 'react';
import GlassCard from './GlassCard';

const GoogleSearch = () => {
    useEffect(() => {
        // Load Google CSE Script
        const script = document.createElement('script');
        script.src = "https://cse.google.com/cse.js?cx=607bad6bc6744489d";
        script.async = true;
        document.body.appendChild(script);

        return () => {
            // Clean up if necessary (though CSE usually manages itself)
            const existingScript = document.querySelector('script[src="https://cse.google.com/cse.js?cx=607bad6bc6744489d"]');
            if (existingScript) {
                document.body.removeChild(existingScript);
            }
        };
    }, []);

    return (
        <GlassCard style={{ padding: '2rem', marginTop: '2rem', border: '1px solid rgba(255,255,255,0.1)' }}>
            <h3 style={{ marginTop: 0, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                🌐 Global Job Search (via Google)
            </h3>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                Search across all major job boards and government portals worldwide.
            </p>
            <div className="gcse-search"></div>
            <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                <a
                    href="https://cse.google.com/cse?cx=607bad6bc6744489d"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#60a5fa', fontSize: '0.85rem', textDecoration: 'none', borderBottom: '1px solid rgba(96, 165, 250, 0.3)', paddingBottom: '2px' }}
                >
                    🔗 Open Full Search Page in New Tab
                </a>
            </div>
        </GlassCard>
    );
};

export default GoogleSearch;
