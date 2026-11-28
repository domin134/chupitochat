// Dónde vive la partida. Hoy: backend local (localStorage), que sincroniza las pestañas
// de un mismo navegador para probar sin Firebase. Mañana: Firebase con la misma interfaz.

import { randomId, withBallot } from './logic'
import type { Game, Player } from './types'

export interface Backend {
  /** Escucha la partida; devuelve la función para dejar de escuchar. */
  subscribe(code: string, onChange: (game: Game | null) => void): () => void
  exists(code: string): Promise<boolean>
  create(game: Game): Promise<void>
  join(code: string, player: Player): Promise<void>
  vote(code: string, key: string, voterId: string, targetId: string): Promise<void>
  /** Cambios de fase y demás acciones de la anfitriona. */
  hostUpdate(code: string, change: (game: Game) => Game): Promise<void>
  /** Quién soy en esta partida, en este dispositivo. */
  myId(code: string): string | null
  setMyId(code: string, id: string): void
}

const PREFIX = 'chupitochat:game:'

function read(code: string): Game | null {
  const raw = localStorage.getItem(PREFIX + code)
  return raw ? (JSON.parse(raw) as Game) : null
}

class LocalBackend implements Backend {
  private listeners = new Map<string, Set<(g: Game | null) => void>>()

  constructor() {
    // Otras pestañas: el evento `storage` llega solo a las que no escribieron.
    window.addEventListener('storage', (e) => {
      if (!e.key?.startsWith(PREFIX)) return
      const code = e.key.slice(PREFIX.length)
      this.emit(code)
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

  // En local cada pestaña es una jugadora distinta, así que la identidad va en sessionStorage
  // (sobrevive a recargar la pestaña). Con Firebase será la identidad anónima del dispositivo.
  myId(code: string) {
    return sessionStorage.getItem(`chupitochat:me:${code}`)
  }

  setMyId(code: string, id: string) {
    sessionStorage.setItem(`chupitochat:me:${code}`, id)
  }
}

export const backend: Backend = new LocalBackend()
