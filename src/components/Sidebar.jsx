export default function Sidebar({ posts = [], locality = null }) {
  const stats = [
  ['Posts total', posts.length],
  ['Resolved', posts.filter(p => p.is_resolved).length],
  ['Issues', posts.filter(p => p.category === 'Issue').length],
  ['Locality', locality || 'All areas'],
]
  const activity = [
    { color: '#E24B4A', text: 'Rahul upvoted a pothole report', time: '1m' },
    { color: '#7C3AED', text: 'Meena posted in Trade', time: '4m' },
    { color: '#0F6E56', text: 'AI resolved a duplicate issue', time: '9m' },
    { color: '#7C3AED', text: 'Priya joined Sec C', time: '12m' },
  ]

  const tags = ['#roads', '#water', '#cricket', '#diwali', '#lights', '#parking']

  const cardStyle = {
    border: '1px solid #1E1B2E',
    borderRadius: '12px',
    background: '#13111F',
    overflow: 'hidden',
  }
  const headStyle = {
    padding: '0.5rem 0.75rem',
    borderBottom: '1px solid #1E1B2E',
    fontFamily: 'monospace',
    fontSize: '0.58rem',
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '1.5px',
    color: '#6B63A0',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
  }
  const bodyStyle = { padding: '0.65rem 0.75rem' }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>

      {/* Post CTA */}
      <button
        style={{
          width: '100%', padding: '0.65rem',
          background: '#7C3AED', border: 'none',
          borderRadius: '10px', fontSize: '0.72rem',
          fontWeight: 700, color: '#fff', cursor: 'pointer',
          letterSpacing: '0.3px',
        }}
        onClick={() => window.location.href = '/create'}
      >+ Post to Colony</button>

      {/* Stats */}
      <div style={cardStyle}>
        <div style={headStyle}>📊 Colony stats</div>
        <div style={bodyStyle}>
          {stats.map(([label, val]) => (
            <div key={label} style={{
              display: 'flex', justifyContent: 'space-between',
              alignItems: 'center', padding: '5px 0',
              borderBottom: '1px solid #0D0D12',
            }}>
              <span style={{ fontSize: '0.62rem', color: '#3D3660' }}>{label}</span>
              <span style={{ fontFamily: 'monospace', fontSize: '0.68rem', fontWeight: 700, color: '#A78BFA' }}>{val}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Live activity */}
      <div style={cardStyle}>
        <div style={headStyle}>⚡ Live activity</div>
        <div style={bodyStyle}>
          {activity.map((a, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '7px', padding: '4px 0', borderBottom: '1px solid #0D0D12' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: a.color, marginTop: '4px', flexShrink: 0 }}></div>
              <div style={{ fontSize: '0.6rem', color: '#6B63A0', lineHeight: 1.4, flex: 1 }}>{a.text}</div>
              <span style={{ fontFamily: 'monospace', fontSize: '0.55rem', color: '#3D3660', flexShrink: 0 }}>{a.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Trending tags */}
      <div style={cardStyle}>
        <div style={headStyle}># Trending</div>
        <div style={{ ...bodyStyle, display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
          {tags.map(tag => (
            <span key={tag} style={{
              fontSize: '0.6rem', fontWeight: 700,
              padding: '3px 8px', borderRadius: '4px',
              border: '1px solid #1E1B2E',
              background: '#0D0D12', color: '#6B63A0',
              cursor: 'pointer',
            }}>{tag}</span>
          ))}
        </div>
      </div>

    </div>
  )
}