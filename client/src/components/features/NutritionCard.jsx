export default function NutritionCard({ data, onReset }) {
    if (!data) return null;

    return (
        <div className="card glass-panel" style={{ animation: 'fadeIn 0.5s ease' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{data.foodName}</h2>
                    <span style={{
                        backgroundColor: data.assessmentColor || 'gray',
                        color: 'white',
                        padding: '2px 8px',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: '0.75rem',
                        textTransform: 'uppercase',
                        fontWeight: 'bold'
                    }}>
                        {data.assessment}
                    </span>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', lineHeight: 1 }}>{data.calories}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>kcal</div>
                </div>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                gap: '0.5rem',
                marginTop: '1.5rem',
                textAlign: 'center'
            }}>
                <MacroItem label="Protein" value={data.macros.protein + 'g'} color="hsl(var(--primary-hue), 70%, 40%)" />
                <MacroItem label="Carbs" value={data.macros.carbs + 'g'} color="hsl(40, 90%, 40%)" />
                <MacroItem label="Fat" value={data.macros.fat + 'g'} color="hsl(0, 70%, 50%)" />
            </div>

            <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
                <h4 style={{ marginBottom: '0.8rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>BETTER ALTERNATIVES</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    {data.suggestions.map((s, idx) => (
                        <div key={idx} style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            fontSize: '0.9rem'
                        }}>
                            <div>
                                <div style={{ fontWeight: 600 }}>{s.name}</div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{s.reason}</div>
                            </div>
                            <div style={{ fontWeight: 'bold', color: 'var(--color-primary)' }}>{s.calories} kcal</div>
                        </div>
                    ))}
                </div>
            </div>

            <button
                className="btn-primary"
                onClick={onReset}
                style={{ marginTop: '1.5rem', width: '100%' }}
            >
                Track Another Meal
            </button>
        </div>
    );
}

function MacroItem({ label, value, color }) {
    return (
        <div style={{
            background: 'rgba(255,255,255,0.5)',
            padding: '0.5rem',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-subtle)'
        }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{label}</div>
            <div style={{ fontWeight: 'bold', color: color }}>{value}</div>
        </div>
    );
}
