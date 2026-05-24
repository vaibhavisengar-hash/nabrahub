import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import API from '../api/axios'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [locality, setLocality] = useState(null)
  const [coords, setCoords] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [locLoading, setLocLoading] = useState(true)
  const { register } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords
        setCoords({ latitude, longitude })
        try {
          const res = await API.get(`/api/location/reverse-geocode?lat=${latitude}&lon=${longitude}`)
          setLocality(`${res.data.locality}, ${res.data.city}`)
        } catch {
          setLocality('Unknown Area')
        } finally {
          setLocLoading(false)
        }
      },
      () => {
        setLocality('Unknown Area')
        setLocLoading(false)
      }
    )
  }, [])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleRegister() {
    if (!form.name || !form.email || !form.password) return setError('Fill in all fields')
    if (form.password.length < 6) return setError('Password must be at least 6 characters')
    setLoading(true)
    setError('')
    try {
      await register(
        form.name, form.email, form.password,
        locality, coords?.latitude, coords?.longitude
      )
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    width: '100%',
    padding: '0.75rem 1rem',
    background: '#0D0D12',
    border: '1px solid #1E1B2E',
    borderRadius: '8px',
    color: '#E8E6FF',
    fontSize: '0.85rem',
    outline: 'none',
    fontFamily: 'inherit',
  }

  return (
    <div style={{
      background: '#0D0D12',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
    }}>
      <div style={{ position: 'fixed', width: '300px', height: '300px', borderRadius: '50%', background: '#4C1D95', top: '-80px', left: '-60px', opacity: 0.2, filter: 'blur(60px)', pointerEvents: 'none' }} />
      <div style={{ position: 'fixed', width: '200px', height: '200px', borderRadius: '50%', background: '#0F766E', bottom: '100px', right: '-40px', opacity: 0.15, filter: 'blur(60px)', pointerEvents: 'none' }} />

      <div style={{
        width: '100%',
        maxWidth: '400px',
        background: '#13111F',
        border: '1px solid #1E1B2E',
        borderRadius: '16px',
        padding: '2rem',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2rem' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '9px', background: '#7C3AED', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="16" height="16" viewBox="0 0 13 13" fill="none">
              <circle cx="4" cy="4" r="2.5" fill="#DDD6FE"/>
              <circle cx="9" cy="4" r="1.5" fill="#7C3AED"/>
              <circle cx="6.5" cy="9" r="2" fill="#A78BFA"/>
            </svg>
          </div>
          <span style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '1.1rem', color: '#E8E6FF' }}>NabraHub</span>
        </div>

        <div style={{ marginBottom: '0.5rem', fontSize: '1.4rem', fontWeight: 800, color: '#E8E6FF' }}>Join your colony</div>
        <div style={{ fontSize: '0.75rem', color: '#6B63A0', marginBottom: '1.8rem' }}>Create your NabraHub account</div>

        {/* Locality detected */}
        <div style={{
          background: '#0D0D12',
          border: '1px solid #1E1B2E',
          borderRadius: '8px',
          padding: '0.6rem 0.9rem',
          marginBottom: '1.2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: locLoading ? '#6B63A0' : '#5DCAA5', flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: '0.6rem', color: '#6B63A0', textTransform: 'uppercase', letterSpacing: '1px' }}>Detected locality</div>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#E8E6FF' }}>
              {locLoading ? 'Detecting...' : locality}
            </div>
          </div>
        </div>

        {error && (
          <div style={{
            background: '#2A0A0A', border: '1px solid #7F1D1D',
            borderRadius: '8px', padding: '0.6rem 0.9rem',
            color: '#FCA5A5', fontSize: '0.75rem', marginBottom: '1rem',
          }}>{error}</div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[
            { label: 'Full Name', name: 'name', type: 'text', placeholder: 'Vaibhavi Sharma' },
            { label: 'Email', name: 'email', type: 'email', placeholder: 'you@example.com' },
            { label: 'Password', name: 'password', type: 'password', placeholder: '••••••••' },
          ].map(field => (
            <div key={field.name}>
              <label style={{ fontSize: '0.68rem', fontWeight: 700, color: '#6B63A0', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '6px' }}>{field.label}</label>
              <input
                type={field.type}
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                style={inputStyle}
                onKeyDown={e => e.key === 'Enter' && handleRegister()}
              />
            </div>
          ))}

          <button
            onClick={handleRegister}
            disabled={loading || locLoading}
            style={{
              width: '100%',
              padding: '0.75rem',
              background: loading ? '#4C1D95' : '#7C3AED',
              border: 'none',
              borderRadius: '8px',
              color: '#fff',
              fontSize: '0.85rem',
              fontWeight: 700,
              cursor: loading ? 'not-allowed' : 'pointer',
              marginTop: '0.5rem',
              fontFamily: 'inherit',
            }}
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </div>

        <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.75rem', color: '#6B63A0' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#A78BFA', fontWeight: 700, textDecoration: 'none' }}>
            Sign in
          </Link>
        </div>
      </div>
    </div>
  )
}