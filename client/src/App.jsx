import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import Login from './pages/Login'
import Onboarding from './pages/onboarding/Onboarding'
import Home from './pages/Home'
import Scanner from './pages/Scanner'
import WorkoutPlan from './pages/WorkoutPlan'
import DietPlan from './pages/DietPlan'
import Profile from './pages/Profile'
import History from './pages/History'

function Navigation() {
  const { currentUser } = useAuth();
  const location = useLocation();

  if (!currentUser || location.pathname === '/onboarding') return null;

  const tabs = [
    { path: '/', label: '🏠 Home' },
    { path: '/analyze', label: '🔍 Scan' },
    { path: '/history', label: '📜 Logs' },
    { path: '/profile', label: '👤 Profile' }
  ];

  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: 'var(--bg-card)',
      borderTop: '1px solid var(--border-subtle)',
      display: 'flex',
      padding: '0.8rem 0',
      zIndex: 100,
      justifyContent: 'space-around'
    }}>
      {tabs.map(tab => (
        <Link
          key={tab.path}
          to={tab.path}
          style={{
            textDecoration: 'none',
            color: location.pathname === tab.path ? 'var(--color-primary)' : 'var(--text-muted)',
            fontWeight: location.pathname === tab.path ? 'bold' : 'normal',
            fontSize: '0.85rem'
          }}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}

function AppContent() {
  const { currentUser } = useAuth();

  if (!currentUser) return <Login />;

  return (
    <>
      <div style={{ paddingBottom: '5rem' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/analyze" element={<Scanner />} />
          <Route path="/workout" element={<WorkoutPlan />} />
          <Route path="/diet" element={<DietPlan />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/history" element={<History />} />
        </Routes>
      </div>
      <Navigation />
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App
