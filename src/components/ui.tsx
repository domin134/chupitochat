import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { AVATAR_BY_ID } from '../avatars/avatars'
import type { Player } from '../game/types'

export function Screen({
  tone = 'albero',
  children,
}: {
  tone?: 'albero' | 'papel' | 'azulejo'
  children: ReactNode
}) {
  return (
    <main className={`screen screen--${tone}`}>
      <div className="screen__inner">{children}</div>
    </main>
  )
}

export function TopBar({ right }: { right?: ReactNode }) {
  return (
    <header className="topbar">
      <span className="logo">Chupito Chat</span>
      {right}
    </header>
  )
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'azulejo' | 'papel' | 'tinta'
  small?: boolean
}

export function Btn({ variant = 'azulejo', small, className = '', type = 'button', ...rest }: BtnProps) {
  const cls = ['btn', variant !== 'azulejo' && `btn--${variant}`, small && 'btn--small', className]
    .filter(Boolean)
    .join(' ')
  return <button type={type} className={cls} {...rest} />
}

/** Avatar de jugadora: el icono que eligió al entrar (SVG del lienzo de identidad). */
export function Avatar({ id, size = 40, label }: { id: string; size?: number; label?: string }) {
  const def = AVATAR_BY_ID[id]
  if (!def) {
    return (
      <span
        className="avatar"
        aria-hidden="true"
        style={{ width: size, height: size, borderRadius: '50%', background: 'var(--tinta)' }}
      />
    )
  }
  return (
    <svg
      className="avatar"
      width={size}
      height={size}
      viewBox="-6 -6 76 76"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      dangerouslySetInnerHTML={{ __html: def.svg }}
    />
  )
}

export function PlayerChip({ player, me }: { player: Player; me?: boolean }) {
  return (
    <span className="chip">
      <Avatar id={player.avatar} size={30} />
      {player.name}
      {me && <span className="muted"> (tú)</span>}
    </span>
  )
}

/** Controles que solo ve la anfitriona, pegados abajo. */
export function HostBar({ children, label = 'Solo lo ves tú, anfitriona' }: { children: ReactNode; label?: string }) {
  return (
    <div className="hostbar">
      <span className="hostbar__label">{label}</span>
      {children}
    </div>
  )
}

/** Paquete envuelto: el regalo nunca se dice, se abre. */
export function Gift() {
  return (
    <svg className="gift" viewBox="0 0 120 120" aria-hidden="true">
      <rect x="14" y="44" width="92" height="66" rx="8" fill="#2350D8" stroke="#1D1424" strokeWidth="5" />
      <rect x="8" y="30" width="104" height="22" rx="6" fill="#2350D8" stroke="#1D1424" strokeWidth="5" />
      <rect x="52" y="30" width="16" height="80" fill="#9BDB4D" stroke="#1D1424" strokeWidth="5" />
      <path d="M60 30 C40 6 22 18 34 30 Z M60 30 C80 6 98 18 86 30 Z" fill="#9BDB4D" stroke="#1D1424" strokeWidth="5" strokeLinejoin="round" />
    </svg>
  )
}
