import { useState } from 'react';

export default function DietPreferences({ data, onSubmit, onBack, loading }) {
    const [prefs, setPrefs] = useState({
        dietType: data.dietType || 'veg',
        allergies: data.allergies || ''
    });

    const handleFinish = () => {
        onSubmit(prefs);
    };

    return (
        <div className="card glass-panel">
            <h3>Dietary Preferences</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>Remember: We only suggest natural, whole foods.</p>

            <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Diet Type</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <button
                        onClick={() => setPrefs({ ...prefs, dietType: 'veg' })}
                        className="btn-primary"
                        style={{
                            backgroundColor: prefs.dietType === 'veg' ? 'var(--color-primary)' : 'var(--bg-app)',
                            color: prefs.dietType === 'veg' ? 'white' : 'var(--text-main)',
                            border: '1px solid var(--border-subtle)'
                        }}
                    >
                        🥦 Vegetarian
                    </button>
                    <button
                        onClick={() => setPrefs({ ...prefs, dietType: 'nonveg' })}
                        className="btn-primary"
                        style={{
                            backgroundColor: prefs.dietType === 'nonveg' ? 'var(--color-primary)' : 'var(--bg-app)',
                            color: prefs.dietType === 'nonveg' ? 'white' : 'var(--text-main)',
                            border: '1px solid var(--border-subtle)'
                        }}
                    >
                        🍗 Non-Vegetarian
                    </button>
                </div>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Food Allergies (Optional)</label>
                <input
                    type="text"
                    value={prefs.allergies}
                    onChange={e => setPrefs({ ...prefs, allergies: e.target.value })}
                    placeholder="e.g. Nuts, Dairy, Gluten..."
                    style={{ width: '100%', padding: '0.8rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}
                />
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button onClick={onBack} disabled={loading} className="btn-primary" style={{ backgroundColor: 'var(--text-muted)' }}>Back</button>
                <button onClick={handleFinish} disabled={loading} className="btn-primary" style={{ flex: 2 }}>
                    {loading ? 'Generating Plans...' : 'Finish Onboarding'}
                </button>
            </div>
        </div>
    );
}
