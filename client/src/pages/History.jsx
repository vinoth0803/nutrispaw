import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getUserFoodLogs } from '../services/foodLogService';
import HistoryList from '../components/features/HistoryList';
import NutritionCard from '../components/features/NutritionCard';

export default function History() {
    const { currentUser } = useAuth();
    const [logs, setLogs] = useState([]);
    const [selectedLog, setSelectedLog] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const data = await getUserFoodLogs(currentUser.uid);
                setLogs(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [currentUser.uid]);

    if (loading) return <div className="container">Loading History...</div>;

    if (selectedLog) {
        return (
            <div className="container">
                <button onClick={() => setSelectedLog(null)} style={{ background: 'none', border: 'none', color: 'var(--color-primary)', marginBottom: '1rem' }}>
                    ← Back to History
                </button>
                <NutritionCard data={selectedLog} onReset={() => setSelectedLog(null)} />
            </div>
        );
    }

    return (
        <div className="container">
            <header style={{ marginBottom: '1.5rem' }}>
                <h2>Your Food Logs</h2>
            </header>
            <HistoryList logs={logs} onSelect={(log) => setSelectedLog(log)} />
        </div>
    );
}
