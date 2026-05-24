export default function CategoryFilter({ categories, active, onChange }) {
  return (
    <div style={{
      margin: '0.8rem 1.5rem 0',
      display: 'flex',
      gap: '6px',
      alignItems: 'center',
      flexWrap: 'wrap',
    }}>
      <span style={{
        fontFamily: 'monospace',
        fontSize: '0.55rem',
        color: '#3D3660',
        letterSpacing: '1.5px',
        textTransform: 'uppercase',
        marginRight: '4px',
      }}>Filter:</span>
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          style={{
            fontSize: '0.65rem',
            fontWeight: 700,
            padding: '4px 12px',
            borderRadius: '6px',
            border: `1px solid ${active === cat ? '#7C3AED' : '#1E1B2E'}`,
            background: active === cat ? '#4C1D95' : '#13111F',
            color: active === cat ? '#DDD6FE' : '#6B63A0',
            cursor: 'pointer',
            letterSpacing: '0.3px',
          }}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}