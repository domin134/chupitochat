import { useState } from 'react'
import { ProfileForm } from '../components/ProfileForm'
import { Btn, Screen } from '../components/ui'
import { backend } from '../game/backend'
import { CATEGORIES } from '../game/content'
import { generateCode, shuffled } from '../game/logic'
import type { Game } from '../game/types'

/** Portada: crear partida (anfitriona) o entrar con un código. */
export function Home({ onGo }: { onGo: (code: string) => void }) {
  const [step, setStep] = useState<'portada' | 'crear'>('portada')
  const [code, setCode] = useState('')
  const [order, setOrder] = useState<'lista' | 'azar'>('lista')
  const [error, setError] = useState<string | null>(null)

  async function create(name: string, avatar: string) {
    let newCode = generateCode()
    while (await backend.exists(newCode)) newCode = generateCode()
    const hostId = backend.newPlayerId(newCode)
    const indices = CATEGORIES.map((_, i) => i)
    const now = Date.now()
    const game: Game = {
      code: newCode,
      hostId,
      createdAt: now,
      categoryOrder: order === 'azar' ? shuffled(indices) : indices,
      phase: 'lobby',
      round: 0,
      question: 0,
      players: { [hostId]: { id: hostId, name, avatar, joinedAt: now } },
    }
    await backend.create(game)
    backend.setMyId(newCode, hostId)
    onGo(newCode)
  }

  async function join() {
    const c = code.trim().toUpperCase()
    if (c.length !== 4) return setError('El código tiene 4 letras.')
    if (!(await backend.exists(c))) return setError('No hay ninguna partida con ese código.')
    onGo(c)
  }

  if (step === 'crear') {
    return (
      <Screen>
        <div className="topbar">
          <span className="logo">Chupito Chat</span>
          <Btn variant="papel" small onClick={() => setStep('portada')}>
            Volver
          </Btn>
        </div>
        <div className="card">
          <h1 style={{ fontSize: 30 }}>Crear partida</h1>
          <p className="muted">Premios de la noche: 8 categorías, 3 preguntas en cada una. Tú también juegas.</p>
        </div>
        <ProfileForm submitLabel="Crear partida" onSubmit={create}>
          <div className="field">
            Orden de las categorías
            <div className="segmented">
              <Btn small variant={order === 'lista' ? 'azulejo' : 'papel'} aria-pressed={order === 'lista'} onClick={() => setOrder('lista')}>
                Como en la lista
              </Btn>
              <Btn small variant={order === 'azar' ? 'azulejo' : 'papel'} aria-pressed={order === 'azar'} onClick={() => setOrder('azar')}>
                Al azar
              </Btn>
            </div>
          </div>
        </ProfileForm>
      </Screen>
    )
  }

  return (
    <Screen>
      <div className="spacer" />
      <div className="center" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <h1 className="logo logo--big">
          Chupito
          <br />
          Chat
        </h1>
        <span className="pill pill--azulejo">Edición Comida de Navidad</span>
      </div>
      <div className="spacer" />
      <Btn onClick={() => setStep('crear')}>Crear partida</Btn>
      <form
        className="card"
        onSubmit={(e) => {
          e.preventDefault()
          join()
        }}
      >
        <label className="field">
          ¿Te han pasado un código?
          <input
            className="input"
            value={code}
            maxLength={4}
            autoCapitalize="characters"
            autoComplete="off"
            placeholder="QDRZ"
            onChange={(e) => {
              setCode(e.target.value.toUpperCase())
              setError(null)
            }}
            style={{ textTransform: 'uppercase', letterSpacing: 4 }}
          />
        </label>
        {error && <p className="error">{error}</p>}
        <Btn type="submit" variant="tinta" small>
          Entrar
        </Btn>
      </form>
    </Screen>
  )
}
