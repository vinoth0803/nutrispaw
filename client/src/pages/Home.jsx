import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { isOnboardingComplete } from '../services/profileService';
import { getCurrentPlans } from '../services/planService';

export default function Home() {
    const { currentUser } = useAuth();
    const navigate = useNavigate();
    const [plans, setPlans] = useState({ workout: null, diet: null });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const check = async () => {
            try {
                const complete = await isOnboardingComplete(currentUser.uid);
                if (!complete) {
                    navigate('/onboarding');
                    return;
                }

                const p = await getCurrentPlans(currentUser.uid);
                setPlans(p);
            } catch (err) {
                console.error("Home.jsx: Error loading data:", err);
                setError("Could not connect. Please check your internet connection.");
            } finally {
                setLoading(false);
            }
        };
        check();
    }, [currentUser.uid, navigate]);

    if (loading) return <div className="container">Loading Dashboard...</div>;
    if (error) return <div className="container" style={{ color: 'orange' }}>{error}</div>;

    return (
        <div className="container">
            <header style={{ marginBottom: '2rem' }}>
                <h1 style={{ color: 'var(--color-primary)' }}>NutriSnap Coach</h1>
                <p style={{ color: 'var(--text-muted)' }}>Welcome back, {currentUser.displayName?.split(' ')[0]}</p>
            </header>

            <main style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div className="card glass-panel" style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                    <h3>Ready for your next meal?</h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Analyze it with AI for goal-based feedback.</p>
                    <Link to="/analyze" className="btn-primary" style={{ textDecoration: 'none' }}>
                        📸 Snap & Analyze
                    </Link>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <Link to="/workout" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
                        <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>💪</div>
                        <div style={{ fontWeight: 'bold' }}>Workout Plan</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{plans.workout?.title || 'Click to view'}</div>
                    </Link>
                    <Link to="/diet" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
                        <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🥗</div>
                        <div style={{ fontWeight: 'bold' }}>Diet Plan</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{plans.diet?.title || 'Click to view'}</div>
                    </Link>
                </div>

                <div className="card">
                    <h4 style={{ marginBottom: '1rem' }}>Today's Progress</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                            <span>Calories Goal</span>
                            <span style={{ fontWeight: 'bold' }}>{plans.diet?.calories || 2000} kcal</span>
                        </div>
                        {/* Placeholder for real tracking in future */}
                        <div style={{ width: '100%', height: '8px', background: 'var(--border-subtle)', borderRadius: '4px' }}>
                            <div style={{ width: '40%', height: '100%', background: 'var(--color-primary)', borderRadius: '4px' }} />
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
