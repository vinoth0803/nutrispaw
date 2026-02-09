export default function HistoryList({ logs, onSelect }) {
    if (!logs || logs.length === 0) {
        return (
            <div className="card" style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                <p style={{ color: 'var(--text-muted)' }}>No logs yet. Start scanning!</p>
            </div>
        );
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {logs.map((log) => (
                <div
                    key={log.id}
                    className="card"
                    onClick={() => onSelect(log)}
                    style={{
                        cursor: 'pointer',
                        padding: '1rem',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        transition: 'transform 0.1s ease',
                        borderLeft: `4px solid ${log.assessmentColor || 'gray'}`
                    }}
                >
                    <div>
                        <div style={{ fontWeight: 'bold' }}>{log.foodName}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            {log.timestamp?.toLocaleDateString()} {log.timestamp?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <div style={{ fontWeight: 'bold', color: 'var(--color-primary)' }}>{log.calories} kcal</div>
                        <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: log.assessmentColor }}>{log.assessment}</div>
                    </div>
                </div>
            ))}
        </div>
    );
}
