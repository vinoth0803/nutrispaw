import { useState } from 'react';

const goals = [
    { id: 'fatLoss', label: '🔥 Fat Loss', desc: 'Burn fat and get leaner' },
    { id: 'muscleGain', label: '💪 Muscle Gain', desc: 'Build strength and size' },
    { id: 'maintenance', label: '⚖️ Maintenance', desc: 'Maintain current weight' },
    { id: 'athletic', label: '🏃 Athletic Performance', desc: 'Speed, power, and stamina' }
];

export default function Goals({ data, onNext, onBack }) {
    const [selected, setSelected] = useState(data || '');

    return (
        <div className="card glass-panel">
            <h3>Choose your goal</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>This helps us tailor your diet and workout.</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {goals.map(g => (
                    <div
                        key={g.id}
                        onClick={() => setSelected(g.id)}
                        style={{
                            padding: '1rem',
                            borderRadius: 'var(--radius-md)',
                            border: `2px solid ${selected === g.id ? 'var(--color-primary)' : 'var(--border-subtle)'}`,
                            backgroundColor: selected === g.id ? 'var(--color-primary-bg)' : 'transparent',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease'
                        }}
                    >
                        <div style={{ fontWeight: 'bold' }}>{g.label}</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{g.desc}</div>
                    </div>
                ))}
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                <button onClick={onBack} className="btn-primary" style={{ backgroundColor: 'var(--text-muted)' }}>Back</button>
                <button
                    onClick={() => selected && onNext(selected)}
                    className="btn-primary"
                    disabled={!selected}
                    style={{ flex: 2 }}
                >
                    Next Step
                </button>
            </div>
        </div>
    );
}
