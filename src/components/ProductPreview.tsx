import GlassCard from './GlassCard';
import { ChartContainer, ChartTooltip, ChartLegend } from './Chart';
import SimpleAreaChart from './SimpleAreaChart';

const ProductPreview = () => {
    const data = [
        { month: 'Jan', applicants: 450, matches: 320 },
        { month: 'Feb', applicants: 520, matches: 380 },
        { month: 'Mar', applicants: 480, matches: 410 },
        { month: 'Apr', applicants: 610, matches: 490 },
        { month: 'May', applicants: 590, matches: 520 },
        { month: 'Jun', applicants: 720, matches: 580 },
    ];

    const chartConfig = {
        applicants: { label: 'Total Applicants', color: '#3b82f6' },
        matches: { label: 'AI Matches', color: '#4ade80' }
    };

    return (
        <section style={{ padding: '4rem 5%', textAlign: 'center', background: 'transparent' }}>
            <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                <GlassCard style={{
                    padding: '2rem',
                    borderRadius: '24px',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    boxShadow: '0 30px 60px -12px rgba(0, 0, 0, 0.5)',
                    background: 'rgba(15, 23, 42, 0.6)',
                }}>
                    <div style={{ textAlign: 'left', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h3 style={{ fontSize: '1.25rem', color: 'white', marginBottom: '0.25rem' }}>Recruitment Velocity</h3>
                            <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Real-time candidate matching performance</p>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ color: '#4ade80', fontWeight: '700', fontSize: '1.2rem' }}>+24%</div>
                                <div style={{ color: '#64748b', fontSize: '0.75rem', textTransform: 'uppercase' }}>Growth</div>
                            </div>
                        </div>
                    </div>

                    <ChartContainer config={chartConfig} style={{ height: '350px' }}>
                        <SimpleAreaChart
                            data={data}
                            dataKey="applicants"
                            color="#3b82f6"
                            height={350}
                        />
                        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
                            <SimpleAreaChart
                                data={data}
                                dataKey="matches"
                                color="#4ade80"
                                height={350}
                            />
                        </div>
                        <ChartLegend />
                    </ChartContainer>
                </GlassCard>
            </div>

            <div style={{ marginTop: '3rem', display: 'flex', justifyContent: 'center', gap: '4rem', flexWrap: 'wrap' }}>
                <div style={{ textAlign: 'center' }}>
                    <h4 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '1.2rem' }}>AI Matching</h4>
                    <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>98% Accuracy</p>
                </div>
                <div style={{ textAlign: 'center' }}>
                    <h4 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '1.2rem' }}>Global Access</h4>
                    <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>50k+ Companies</p>
                </div>
                <div style={{ textAlign: 'center' }}>
                    <h4 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '1.2rem' }}>Fast Results</h4>
                    <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>2.5x More Interviews</p>
                </div>
            </div>
        </section>
    );
};

export default ProductPreview;
