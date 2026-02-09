import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getCurrentPlans } from '../services/planService';

export default function WorkoutPlan() {
    const { currentUser } = useAuth();
    const [plan, setPlan] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const { workout } = await getCurrentPlans(currentUser.uid);
                setPlan(workout);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [currentUser.uid]);

    if (loading) return <div className="container">Loading Plan...</div>;
    if (!plan) return <div className="container">No workout plan generated yet. Check your profile.</div>;

    return (
        <div className="container">
            <header style={{ marginBottom: '1.5rem' }}>
                <h2 style={{ color: 'var(--color-primary)' }}>{plan.title}</h2>
                <p style={{ color: 'var(--text-muted)' }}>{plan.overview}</p>
            </header>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {plan.days.map((day, idx) => (
                    <div key={idx} className="card glass-panel" style={{ borderLeft: '4px solid var(--color-primary)' }}>
                        <h3 style={{ marginBottom: '0.8rem' }}>{day.day}: {day.focus}</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {day.exercises.map((ex, exIdx) => (
                                <div key={exIdx} style={{ paddingBottom: '0.8rem', borderBottom: exIdx < day.exercises.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                                        <div style={{ fontWeight: 'bold' }}>{ex.name}</div>
                                        <div style={{ fontSize: '0.8rem', backgroundColor: 'var(--color-primary-bg)', color: 'var(--color-primary)', padding: '2px 8px', borderRadius: '4px' }}>
                                            {ex.sets} sets × {ex.reps}
                                        </div>
                                    </div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                        🎯 {ex.targetMuscles.join(', ')} | ⏱️ Rest: {ex.rest}
                                    </div>
                                    <div style={{ marginTop: '0.5rem', fontSize: '0.85rem' }}>
                                        {ex.instructions.map((step, sIdx) => <div key={sIdx}>• {step}</div>)}
                                    </div>
                                    {ex.safetyTips && (
                                        <div style={{ marginTop: '0.5rem', fontSize: '0.75rem', fontStyle: 'italic', color: 'var(--text-muted)' }}>
                                            💡 Tip: {ex.safetyTips}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className="card" style={{ marginTop: '2rem', backgroundColor: '#fffbe6', border: '1px solid #ffe58f' }}>
                <h4 style={{ color: '#856404' }}>Safety Warning</h4>
                <p style={{ fontSize: '0.8rem', color: '#856404' }}>{plan.safetyWarning}</p>
            </div>
        </div>
    );
}
