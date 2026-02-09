import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getProfile } from '../services/profileService';
import { getCurrentPlans, generateWorkoutPlan, generateDietPlan } from '../services/planService';

export default function Profile() {
    const { currentUser } = useAuth();
    const [profile, setProfile] = useState(null);
    const [plans, setPlans] = useState({ workout: null, diet: null });
    const [loading, setLoading] = useState(true);
    const [isRegenerating, setIsRegenerating] = useState(false);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        try {
            const [p, pl] = await Promise.all([
                getProfile(currentUser.uid),
                getCurrentPlans(currentUser.uid)
            ]);
            setProfile(p);
            setPlans(pl);
        } catch (error) {
            console.error("Failed to load profile", error);
        } finally {
            setLoading(false);
        }
    };

    const handleRegenerate = async () => {
        setIsRegenerating(true);
        try {
            await Promise.all([
                generateWorkoutPlan(currentUser.uid, profile),
                generateDietPlan(currentUser.uid, profile, profile.dietPreferences)
            ]);
            await loadData();
            alert("Plans regenerated successfully!");
        } catch (error) {
            console.error("Regeneration failed", error);
            alert("Failed to regenerate plans.");
        } finally {
            setIsRegenerating(false);
        }
    };

    if (loading) return <div className="container">Loading...</div>;

    return (
        <div className="container">
            <header style={{ marginBottom: '2rem' }}>
                <h2>User Profile</h2>
                <p style={{ color: 'var(--text-muted)' }}>Managed by AI Persona Coach</p>
            </header>

            <div className="card glass-panel" style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Height</div>
                        <div style={{ fontWeight: 'bold' }}>{profile?.height} cm</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Weight</div>
                        <div style={{ fontWeight: 'bold' }}>{profile?.weight} kg</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Goal</div>
                        <div style={{ fontWeight: 'bold', textTransform: 'capitalize' }}>{profile?.goals}</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Level</div>
                        <div style={{ fontWeight: 'bold', textTransform: 'capitalize' }}>{profile?.level}</div>
                    </div>
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <button
                    onClick={handleRegenerate}
                    className="btn-primary"
                    disabled={isRegenerating}
                    style={{ backgroundColor: 'var(--color-primary-bg)', color: 'var(--color-primary)', border: '1px solid var(--color-primary)' }}
                >
                    {isRegenerating ? 'Working...' : '🔄 Regenerate AI Plans'}
                </button>

                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                    Plans are updated based on your latest profile and preferences.
                </p>
            </div>
        </div>
    );
}
