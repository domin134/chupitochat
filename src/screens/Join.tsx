import { useState } from 'react'
import { ProfileForm } from '../components/ProfileForm'
import { Screen, TopBar } from '../components/ui'
import { backend } from '../game/backend'
import { MAX_PLAYERS } from '../game/content'
import { activePlayers, normalizeName } from '../game/logic'
import type { Game } from '../game/types'

/** J1: entrar con nombre e icono. */
export function Join({ game, onJoined }: { game: Game; onJoined: () => void }) {
  const [error, setError] = useState<string | null>(null)
  const players = activePlayers(game)
  const takenBy = Object.fromEntries(players.map((p) => [p.avatar, p.name]))

  async function join(name: string, avatar: string) {
    if (players.length >= MAX_PLAYERS) return setError(`La partida está llena (${MAX_PLAYERS} jugadoras).`)
    if (players.some((p) => normalizeName(p.name) === normalizeName(name))) {
      return setError(`Ya hay una ${name}. Ponte otro nombre, por ejemplo «${name} M.».`)
    }
    if (takenBy[avatar]) return setError('Ese icono lo acaba de coger otra. Elige otro.')
    const id = backend.newPlayerId(game.code)
    await backend.join(game.code, { id, name, avatar, joinedAt: Date.now() })
    backend.setMyId(game.code, id)
    onJoined()
  }

  return (
    <Screen>
      <TopBar right={<span className="pill">{game.code}</span>} />
      <div className="card card--azulejo">
        <h1 style={{ fontSize: 30 }}>¡Entra en la partida!</h1>
        {game.phase !== 'lobby' && <p className="muted">Ya ha empezado: entras en la siguiente pregunta.</p>}
      </div>
      <ProfileForm takenBy={takenBy} submitLabel="Entrar" onSubmit={join} error={error} />
    </Screen>
  )
}
