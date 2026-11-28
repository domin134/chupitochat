// Backend para probar sin conexión: la partida vive en localStorage y se sincroniza
// entre pestañas del mismo navegador. Se activa con VITE_BACKEND=local.

import type { Backend } from './backend'
import { randomId, withBallot } from './logic'
import type { Game, Player } from './types'

const PREFIX = 'chupitochat:game:'

function read(code: string): Game | null {
  const raw = localStorage.getItem(PREFIX + code)
  return raw ? (JSON.parse(raw) as Game) : null
}

export class LocalBackend implements Backend {
  private listeners = new Map<string, Set<(g: Game | null) => void>>()

  constructor() {
    // Otras pestañas: el evento `storage` llega solo a las que no escribieron.
    window.addEventListener('storage', (e) => {
      if (!e.key?.startsWith(PREFIX)) return
      this.emit(e.key.slice(PREFIX.length))
    })
  }

  private emit(code: string) {
    const game = read(code)
    this.listeners.get(code)?.forEach((cb) => cb(game))
  }

  private write(code: string, change: (g: Game) => Game) {
    const game = read(code)
    if (!game) throw new Error('La partida no existe')
    localStorage.setItem(PREFIX + code, JSON.stringify(change(game)))
    this.emit(code)
  }

  async ready() {}

  subscribe(code: string, onChange: (g: Game | null) => void) {
    if (!this.listeners.has(code)) this.listeners.set(code, new Set())
    this.listeners.get(code)!.add(onChange)
    onChange(read(code))
    return () => {
      this.listeners.get(code)?.delete(onChange)
    }
  }

  async exists(code: string) {
    return read(code) !== null
  }

  async create(game: Game) {
    localStorage.setItem(PREFIX + game.code, JSON.stringify(game))
    this.emit(game.code)
  }

  async join(code: string, player: Player) {
    this.write(code, (g) => ({ ...g, players: { ...g.players, [player.id]: player } }))
  }

  async vote(code: string, key: string, voterId: string, targetId: string) {
    this.write(code, (g) => withBallot(g, key, voterId, targetId, randomId()))
  }

  async hostUpdate(code: string, change: (g: Game) => Game) {
    this.write(code, change)
  }

  async reveal(code: string, _keys: string[], change: (g: Game) => Game) {
    this.write(code, change)
  }

  // Cada pestaña es una jugadora distinta: la identidad va en sessionStorage.
  myId(code: string) {
    return sessionStorage.getItem(`chupitochat:me:${code}`)
  }

  newPlayerId() {
    return randomId()
  }

  setMyId(code: string, id: string) {
    sessionStorage.setItem(`chupitochat:me:${code}`, id)
  }
}
