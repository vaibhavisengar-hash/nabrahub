import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const tabs = [
    { label: 'Feed', path: '/' },
    { label: 'Events', path: '/events' },
    { label: 'Trade', path: '/trade' },
    { label: 'Help', path: '/help' },
  ]

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <nav style={{
      background: 'rgba(13,13,18,0.95)',
      borderBottom: '1px solid #1E1B2E',
      padding: '0.85rem 1.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{ width: '26px', height: '26px', borderRadius: '7px', background: '#7C3AED', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <circle cx="4" cy="4" r="2.5" fill="#DDD6FE"/>
            <circle cx="9" cy="4" r="1.5" fill="#7C3AED"/>
            <circle cx="6.5" cy="9" r="2" fill="#A78BFA"/>
          </svg>
        </div>
        <span style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '1rem', color: '#E8E6FF', letterSpacing: '-0.5px' }}>NabraHub</span>
      </Link>

      <div style={{ display: 'flex', gap: '2px', background: '#13111F', border: '1px solid #1E1B2E', borderRadius: '8px', padding: '3px' }}>
        {tabs.map(tab => (
          <Link key={tab.path} to={tab.path} style={{ textDecoration: 'none' }}>
            <div style={{
              fontSize: '0.65rem', fontWeight: 700,
              padding: '4px 14px', borderRadius: '6px',
              background: location.pathname === tab.path ? '#7C3AED' : 'transparent',
              color: location.pathname === tab.path ? '#fff' : '#6B63A0',
              cursor: 'pointer', letterSpacing: '0.5px', textTransform: 'uppercase',
            }}>{tab.label}</div>
          </Link>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {user ? (
          <>
            <Link to="/create" style={{ textDecoration: 'none' }}>
              <div style={{ background: '#7C3AED', color: '#fff', borderRadius: '8px', padding: '6px 14px', fontSize: '0.68rem', fontWeight: 700, cursor: 'pointer' }}>
                + Post
              </div>
            </Link>
            <div
              onClick={handleLogout}
              style={{ width: '30px', height: '30px', borderRadius: '8px', background: '#4C1D95', border: '1px solid #7C3AED', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', fontWeight: 700, color: '#DDD6FE', cursor: 'pointer' }}
              title="Logout"
            >
              {user.name?.charAt(0).toUpperCase()}
            </div>
          </>
        ) : (
          <Link to="/login" style={{ textDecoration: 'none' }}>
            <div style={{ background: '#7C3AED', color: '#fff', borderRadius: '8px', padding: '6px 14px', fontSize: '0.68rem', fontWeight: 700, cursor: 'pointer' }}>
              Sign In
            </div>
          </Link>
        )}
      </div>
    </nav>
  )
}