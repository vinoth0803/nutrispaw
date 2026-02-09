import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getCurrentPlans } from '../services/planService';

export default function DietPlan() {
    const { currentUser } = useAuth();
    const [plan, setPlan] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const { diet } = await getCurrentPlans(currentUser.uid);
                setPlan(diet);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [currentUser.uid]);

    if (loading) return <div className="container">Loading Plan...</div>;
    if (!plan) return <div className="container">No diet plan generated yet. Check your profile.</div>;

    return (
        <div className="container">
            <header style={{ marginBottom: '1.5rem' }}>
                <h2 style={{ color: 'var(--color-primary)' }}>{plan.title}</h2>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                    <div className="card" style={{ padding: '0.5rem 1rem', textAlign: 'center' }}>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Calories</div>
                        <div style={{ fontWeight: 'bold' }}>{plan.calories} kcal</div>
                    </div>
                    <div className="card" style={{ padding: '0.5rem 1rem', textAlign: 'center', flex: 1 }}>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Macros (P/C/F)</div>
                        <div style={{ fontWeight: 'bold' }}>{plan.macros.protein} / {plan.macros.carbs} / {plan.macros.fat}</div>
                    </div>
                </div>
            </header>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {plan.meals.map((meal, idx) => (
                    <div key={idx} className="card glass-panel" style={{ borderLeft: '4px solid var(--color-action)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem' }}>
                            <h3 style={{ textTransform: 'capitalize' }}>{meal.type}</h3>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>⏱️ {meal.totalTime}</span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                            {meal.items.map((item, iIdx) => (
                                <div key={iIdx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <div style={{ fontWeight: '600' }}>{item.name}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.portion}</div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontWeight: 'bold' }}>{item.calories} kcal</div>
                                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>P:{item.macros.p} C:{item.macros.c} F:{item.macros.f}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className="card" style={{ marginTop: '2rem' }}>
                <h3>🛒 Shopping List</h3>
                <ul style={{ marginTop: '0.8rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                    {plan.shoppingList.map((item, idx) => (
                        <li key={idx} style={{ fontSize: '0.85rem' }}>{item}</li>
                    ))}
                </ul>
            </div>

            <div style={{ marginTop: '2rem', padding: '1rem', borderTop: '1px solid var(--border-subtle)', textAlign: 'center' }}>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{plan.hydrationAdvice}</p>
            </div>
        </div>
    );
}
