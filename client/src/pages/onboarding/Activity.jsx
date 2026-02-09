import { useState } from 'react';

export default function Activity({ data, onNext, onBack }) {
    const [type, setType] = useState(data.type || 'home');
    const [level, setLevel] = useState(data.level || 'beginner');

    return (
        <div className="card glass-panel">
            <h3>Training Environment</h3>

            <div style={{ marginBottom: '2rem' }}>
                <p style={{ fontSize: '0.9rem', marginBottom: '0.8rem' }}>Where do you plan to work out?</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <button
                        onClick={() => setType('home')}
                        className="btn-primary"
                        style={{
                            backgroundColor: type === 'home' ? 'var(--color-primary)' : 'var(--bg-app)',
                            color: type === 'home' ? 'white' : 'var(--text-main)',
                            border: '1px solid var(--border-subtle)'
                        }}
                    >
                        🏠 Home
                    </button>
                    <button
                        onClick={() => setType('gym')}
                        className="btn-primary"
                        style={{
                            backgroundColor: type === 'gym' ? 'var(--color-primary)' : 'var(--bg-app)',
                            color: type === 'gym' ? 'white' : 'var(--text-main)',
                            border: '1px solid var(--border-subtle)'
                        }}
                    >
                        💪 Gym
                    </button>
                </div>
            </div>

            <div>
                <p style={{ fontSize: '0.9rem', marginBottom: '0.8rem' }}>Your Experience Level</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    {['beginner', 'intermediate', 'advanced'].map(l => (
                        <div
                            key={l}
                            onClick={() => setLevel(l)}
                            style={{
                                padding: '0.8rem 1rem',
                                borderRadius: 'var(--radius-md)',
                                border: `2px solid ${level === l ? 'var(--color-primary)' : 'var(--border-subtle)'}`,
                                cursor: 'pointer',
                                textTransform: 'capitalize'
                            }}
                        >
                            {l}
                        </div>
                    ))}
                </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                <button onClick={onBack} className="btn-primary" style={{ backgroundColor: 'var(--text-muted)' }}>Back</button>
                <button onClick={() => onNext({ type, level })} className="btn-primary" style={{ flex: 2 }}>Next Step</button>
            </div>
        </div>
    );
}
