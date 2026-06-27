export default function Logo({ size = 52, wordmark = true, variant = 'dark' }) {
  const red = variant === 'light' ? '#ffffff' : '#e30613'
  const gray = variant === 'light' ? 'rgba(255,255,255,.85)' : '#6b6b7b'

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 70 60"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Caja Trujillo"
        role="img"
      >
        <circle cx="31" cy="7" r="5" fill="#ffd200" />

        <path
          d="M13 20
             Q13 14 19 14
             H50
             Q56 14 56 20
             V49
             H44
             V39
             H25
             V49
             H13
             Z"
          fill="#e30613"
        />

        <rect x="24" y="23" width="22" height="8" rx="3" fill="#ffffff" />

        <path
          d="M12 54
             C22 50 43 50 59 53"
          stroke="#ffd200"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
      </svg>

      {wordmark && (
        <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 0.95 }}>
          <span
            style={{
              fontWeight: 900,
              fontSize: Math.round(size * 0.45),
              color: red,
              letterSpacing: '0.2px',
              textTransform: 'uppercase',
            }}
          >
            CAJA
          </span>

          <span
            style={{
              fontWeight: 900,
              fontSize: Math.round(size * 0.45),
              color: red,
              letterSpacing: '0.2px',
              textTransform: 'uppercase',
            }}
          >
            TRUJILLO
          </span>

          <span
            style={{
              marginTop: 4,
              fontSize: Math.max(9, Math.round(size * 0.18)),
              fontWeight: 700,
              color: gray,
              letterSpacing: '1.4px',
            }}
          >
            CORE FINANCIERO
          </span>
        </span>
      )}
    </span>
  )
}