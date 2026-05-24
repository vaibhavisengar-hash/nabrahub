import { useState, useEffect } from 'react'
import PostCard from '../components/PostCard'
import Sidebar from '../components/Sidebar'
import CategoryFilter from '../components/CategoryFilter'
import API from '../api/axios'

const CATEGORIES = ['All', 'Issue', 'Event', 'Trade', 'Help']

export default function Home() {
  const [posts, setPosts] = useState([])
  const [locality, setLocality] = useState(null)
  const [city, setCity] = useState(null)
  const [activeCategory, setActiveCategory] = useState('All')
  const [loading, setLoading] = useState(true)
  const [locationError, setLocationError] = useState(false)

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocationError(true)
      fetchPosts(null)
      return
    }
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords
        try {
          const res = await API.get(`/api/location/reverse-geocode?lat=${latitude}&lon=${longitude}`)
          setLocality(res.data.locality)
          setCity(res.data.city)
          fetchPosts(res.data.locality)
        } catch {
          setLocationError(true)
          fetchPosts(null)
        }
      },
      () => {
        setLocationError(true)
        fetchPosts(null)
      }
    )
  }, [])

  async function fetchPosts(loc) {
    try {
      const params = {}
      if (loc) params.locality = loc
      if (activeCategory !== 'All') params.category = activeCategory
      const res = await API.get('/api/posts/', { params })
      setPosts(res.data)
    } catch {
      setPosts([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (locality !== null) fetchPosts(locality)
  }, [activeCategory])

  return (
    <div style={{ background: '#0D0D12', minHeight: '100vh', paddingBottom: '3rem' }}>

      {/* Hero */}
      <div style={{
        margin: '1rem 1.5rem 0',
        background: '#13111F',
        border: '1px solid #1E1B2E',
        borderLeft: '3px solid #7C3AED',
        borderRadius: '12px',
        padding: '1.1rem 1.4rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div>
          <div style={{ fontFamily: 'monospace', fontSize: '0.58rem', color: '#7C3AED', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '4px' }}>
            {loading ? '// detecting location...' : locationError ? '// location unavailable' : '// active locality'}
          </div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#E8E6FF', lineHeight: 1.1 }}>
            {loading ? (
              <span style={{ color: '#3D3660' }}>Locating you...</span>
            ) : locationError ? (
              <span style={{ color: '#6B63A0' }}>All Localities</span>
            ) : (
              <>{locality},<br />{city}</>
            )}
          </div>
          <div style={{ fontSize: '0.68rem', color: '#6B63A0', marginTop: '4px' }}>
            {posts.length} posts in your area
          </div>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          {[
            [posts.filter(p => !p.is_resolved).length, 'Issues'],
            [posts.filter(p => p.is_resolved).length, 'Resolved'],
            [posts.length, 'Total'],
          ].map(([num, label]) => (
            <div key={label} style={{
              textAlign: 'center',
              padding: '8px 14px',
              borderRadius: '8px',
              background: '#0D0D12',
              border: '1px solid #1E1B2E',
            }}>
              <div style={{ fontFamily: 'monospace', fontSize: '1.3rem', fontWeight: 700, color: '#A78BFA', lineHeight: 1 }}>{num}</div>
              <div style={{ fontSize: '0.55rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#6B63A0', marginTop: '3px' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filter */}
      <CategoryFilter
        categories={CATEGORIES}
        active={activeCategory}
        onChange={setActiveCategory}
      />

      {/* Main layout */}
      <div style={{
        margin: '0.8rem 1.5rem 0',
        display: 'grid',
        gridTemplateColumns: '1fr 210px',
        gap: '1rem',
        alignItems: 'start',
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          {loading ? (
            <div style={{ color: '#6B63A0', fontFamily: 'monospace', fontSize: '0.8rem', padding: '2rem', textAlign: 'center' }}>
              ⚡ Detecting your locality...
            </div>
          ) : posts.length === 0 ? (
            <div style={{
              background: '#13111F',
              border: '1px solid #1E1B2E',
              borderRadius: '12px',
              padding: '3rem',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🏘️</div>
              <div style={{ color: '#E8E6FF', fontWeight: 700, marginBottom: '0.3rem' }}>No posts here yet</div>
              <div style={{ color: '#6B63A0', fontSize: '0.75rem' }}>Be the first to post in your locality!</div>
            </div>
          ) : (
            posts.map(post => <PostCard key={post.id} post={post} />)
          )}
        </div>
        <Sidebar posts={posts} locality={locality} />
      </div>
    </div>
  )
}