import { useState, type ReactNode } from 'react'
import { AVATARS } from '../avatars/avatars'
import { Avatar, Btn } from './ui'

/** Nombre + icono. Los iconos que ya tiene alguien salen apagados con su nombre. */
export function ProfileForm({
  takenBy = {},
  submitLabel,
  onSubmit,
  error,
  children,
}: {
  takenBy?: Record<string, string>
  submitLabel: string
  onSubmit: (name: string, avatar: string) => void
  error?: string | null
  children?: ReactNode
}) {
  const [name, setName] = useState('')
  const [avatar, setAvatar] = useState<string | null>(null)
  const ready = name.trim().length > 0 && avatar !== null

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        if (ready) onSubmit(name.trim(), avatar!)
      }}
      style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
    >
      <label className="field">
        Tu nombre
        <input
          className="input"
          value={name}
          maxLength={14}
          autoComplete="off"
          onChange={(e) => setName(e.target.value)}
          placeholder="Como te llaman"
        />
      </label>

      <div className="field">
        <span>
          Elige tu icono <span className="muted">· será tu avatar</span>
        </span>
        <div className="avatar-grid">
          {AVATARS.map((a) => {
            const owner = takenBy[a.id]
            return (
              <button
                key={a.id}
                type="button"
                className="avatar-opt"
                aria-pressed={avatar === a.id}
                aria-label={owner ? `${a.label}, lo tiene ${owner}` : a.label}
                disabled={Boolean(owner)}
                onClick={() => setAvatar(a.id)}
              >
                <Avatar id={a.id} size={56} />
                {owner && <span className="avatar-opt__taken">Lo tiene {owner}</span>}
              </button>
            )
          })}
        </div>
      </div>

      {children}
      {error && <p className="error">{error}</p>}

      <Btn type="submit" disabled={!ready}>
        {submitLabel}
      </Btn>
    </form>
  )
}
