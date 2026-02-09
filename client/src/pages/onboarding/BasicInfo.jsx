import { useState } from 'react';

export default function BasicInfo({ data, onNext }) {
    const [form, setForm] = useState({
        age: data.age || '',
        gender: data.gender || 'male',
        height: data.height || '',
        weight: data.weight || ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (form.age && form.height && form.weight) {
            onNext(form);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="card glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <h3>Tell us about yourself</h3>

            <div className="input-group">
                <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.9rem' }}>Age</label>
                <input
                    type="number"
                    value={form.age}
                    onChange={e => setForm({ ...form, age: e.target.value })}
                    placeholder="e.g. 25"
                    style={{ width: '100%', padding: '0.8rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}
                    required
                />
            </div>

            <div className="input-group">
                <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.9rem' }}>Gender</label>
                <select
                    value={form.gender}
                    onChange={e => setForm({ ...form, gender: e.target.value })}
                    style={{ width: '100%', padding: '0.8rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}
                >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="input-group">
                    <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.9rem' }}>Height (cm)</label>
                    <input
                        type="number"
                        value={form.height}
                        onChange={e => setForm({ ...form, height: e.target.value })}
                        placeholder="e.g. 175"
                        style={{ width: '100%', padding: '0.8rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}
                        required
                    />
                </div>
                <div className="input-group">
                    <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.9rem' }}>Weight (kg)</label>
                    <input
                        type="number"
                        value={form.weight}
                        onChange={e => setForm({ ...form, weight: e.target.value })}
                        placeholder="e.g. 70"
                        style={{ width: '100%', padding: '0.8rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}
                        required
                    />
                </div>
            </div>

            <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>Next Step</button>
        </form>
    );
}
