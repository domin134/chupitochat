export default function App() {
  return (
    <main
      style={{
        minHeight: '100dvh',
        display: 'grid',
        placeItems: 'center',
        padding: 16,
        textAlign: 'center',
      }}
    >
      <div>
        <h1 style={{ fontSize: 'clamp(48px, 16vw, 88px)', lineHeight: 0.95, color: 'var(--papel)', WebkitTextStroke: '3px var(--tinta)', paintOrder: 'stroke fill' }}>
          Chupito
          <br />
          Chat
        </h1>
        <p
          style={{
            display: 'inline-block',
            marginTop: 16,
            padding: '6px 14px',
            background: 'var(--azulejo)',
            color: 'var(--papel)',
            fontWeight: 600,
            borderRadius: 999,
          }}
        >
          Edición Comida de Navidad
        </p>
        <p style={{ marginTop: 24, fontWeight: 600 }}>En construcción</p>
      </div>
    </main>
  )
}
