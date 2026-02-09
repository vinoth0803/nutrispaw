import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
    const { loginWithGoogle } = useAuth();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    async function handleLogin() {
        try {
            setError('');
            setLoading(true);
            await loginWithGoogle();
            // Redirect handled by App.jsx viewing user state or router
        } catch (err) {
            console.error("Login failed", err);
            setError('Failed to log in: ' + err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="container" style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
            <div className="card glass-panel" style={{ width: '100%' }}>
                <h2 style={{ marginBottom: '1rem' }}>NutriSnap 🍎</h2>
                <p style={{ marginBottom: '2rem', color: 'var(--text-muted)' }}>
                    Snap your food, track your nutrition.
                </p>

                {error && (
                    <div style={{
                        backgroundColor: 'hsl(var(--err-hue), 90%, 95%)',
                        color: 'hsl(var(--err-hue), 60%, 40%)',
                        padding: '0.5rem',
                        borderRadius: 'var(--radius-sm)',
                        marginBottom: '1rem',
                        fontSize: '0.9rem'
                    }}>
                        {error}
                    </div>
                )}

                <button
                    className="btn-primary"
                    onClick={handleLogin}
                    disabled={loading}
                    style={{ backgroundColor: '#4285F4' }} /* Google Blue */
                >
                    {loading ? 'Signing in...' : 'Continue with Google'}
                </button>
            </div>
        </div>
    );
}
