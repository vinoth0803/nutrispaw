import { useState } from 'react';

export default function Lifestyle({ data, onNext, onBack }) {
    const [lifestyle, setLifestyle] = useState({
        activityLevel: data.activityLevel || 'moderate',
        injuries: data.injuries || ''
    });

    return (
        <div className="card glass-panel">
            <h3>Lifestyle & Health</h3>

            <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Daily Activity Level</label>
                <select
                    value={lifestyle.activityLevel}
                    onChange={e => setLifestyle({ ...lifestyle, activityLevel: e.target.value })}
                    style={{ width: '100%', padding: '0.8rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}
                >
                    <option value="sedentary">Sedentary (Office job, little movement)</option>
                    <option value="moderate">Moderate (Active daily life)</option>
                    <option value="active">Active (Heavy physical work/sports)</option>
                </select>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Injuries or Health Conditions (Optional)</label>
                <textarea
                    value={lifestyle.injuries}
                    onChange={e => setLifestyle({ ...lifestyle, injuries: e.target.value })}
                    placeholder="e.g. Lower back pain, knee issues..."
                    style={{
                        width: '100%',
                        padding: '0.8rem',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-subtle)',
                        minHeight: '100px',
                        fontFamily: 'inherit'
                    }}
                />
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button onClick={onBack} className="btn-primary" style={{ backgroundColor: 'var(--text-muted)' }}>Back</button>
                <button onClick={() => onNext(lifestyle)} className="btn-primary" style={{ flex: 2 }}>Next Step</button>
            </div>
        </div>
    );
}
