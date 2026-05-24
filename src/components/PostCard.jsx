import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const CAT_STYLES = {
  Issue:  { bg: '#2A0A0A', border: '#7F1D1D', color: '#FCA5A5' },
  Event:  { bg: '#052E1C', border: '#0F6E56', color: '#5DCAA5' },
  Trade:  { bg: '#1A103A', border: '#4C1D95', color: '#A78BFA' },
  Help:   { bg: '#1A1A0A', border: '#854F0B', color: '#FCD34D' },
}

export default function PostCard({ post }) {
  const [upvoted, setUpvoted] = useState(false)
  const [upvotes, setUpvotes] = useState(post.upvotes)
  const navigate = useNavigate()
  const cat = CAT_STYLES[post.category] || CAT_STYLES.Issue

  function handleUpvote() {
    setUpvoted(!upvoted)
    setUpvotes(upvoted ? upvotes - 1 : upvotes + 1)
  }

  return (
    <div
      style={{
        border: '1px solid #1E1B2E',
        borderRadius: '12px',
        background: '#13111F',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'border-color 0.15s',
      }}
      onMouseEnter={e => e.currentTarget.style.borderColor = '#3D3660'}
      onMouseLeave={e => e.currentTarget.style.borderColor = '#1E1B2E'}
      onClick={() => navigate(`/post/${post.id}`)}
    >
      {/* Top */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.7rem 0.9rem 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '28px', height: '28px',
            borderRadius: '8px',
            background: post.avatarColor,
            border: `1px solid ${post.avatarBorder}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '0.6rem', fontWeight: 700, color: post.avatarText,
            flexShrink: 0,
          }}>{post.initials}</div>
          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#C4B5FD' }}>{post.user}</div>
            <div style={{ fontSize: '0.6rem', color: '#3D3660' }}>{post.location} · {post.time}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
          {post.aiTag && (
            <div style={{
              fontSize: '0.55rem', fontWeight: 700,
              padding: '2px 7px', borderRadius: '4px',
              background: '#1A0F3A', border: '1px solid #4C1D95',
              color: '#A78BFA', textTransform: 'uppercase', letterSpacing: '0.5px',
            }}>AI: {post.aiTag}</div>
          )}
          <div style={{
            fontSize: '0.58rem', fontWeight: 700,
            padding: '2px 8px', borderRadius: '4px',
            background: cat.bg, border: `1px solid ${cat.border}`,
            color: cat.color, textTransform: 'uppercase', letterSpacing: '0.5px',
          }}>{post.category}</div>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '0.55rem 0.9rem 0.7rem' }}>
        <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#E8E6FF', lineHeight: 1.35, marginBottom: '0.3rem' }}>
          {post.title}
        </div>
        <div style={{ fontSize: '0.7rem', color: '#6B63A0', lineHeight: 1.55 }}>
          {post.desc}
        </div>
      </div>

      {/* Footer */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0.5rem 0.9rem',
        borderTop: '1px solid #1A1726',
      }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ display: 'flex', gap: '5px' }}>
          {[
            { label: `▲ ${upvotes}`, action: handleUpvote, active: upvoted },
            { label: `💬 ${post.comments}`, action: null },
            { label: '↗ Share', action: null },
          ].map(({ label, action, active }) => (
            <button
              key={label}
              onClick={action}
              style={{
                fontSize: '0.62rem', fontWeight: 700,
                padding: '4px 9px', borderRadius: '6px',
                border: `1px solid ${active ? '#7C3AED' : '#1E1B2E'}`,
                background: active ? '#4C1D95' : '#0D0D12',
                color: active ? '#DDD6FE' : '#6B63A0',
                cursor: 'pointer',
              }}
            >{label}</button>
          ))}
        </div>
        {post.resolved && (
          <div style={{
            fontSize: '0.58rem', fontWeight: 700,
            padding: '2px 8px', borderRadius: '4px',
            background: '#0F2A1E', border: '1px solid #0F6E56',
            color: '#5DCAA5', textTransform: 'uppercase', letterSpacing: '0.5px',
          }}>✓ Resolved</div>
        )}
      </div>

      {/* AI urgency bar */}
      {post.aiTag === 'urgent' && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: '5px',
          padding: '5px 0.9rem',
          background: '#180C30', borderTop: '1px solid #4C1D95',
          fontSize: '0.6rem', fontWeight: 700,
          color: '#A78BFA', textTransform: 'uppercase', letterSpacing: '0.5px',
        }}>
          ⚠ AI flagged · safety risk · priority 1
        </div>
      )}
    </div>
  )
}