// Dónde vive la partida. Por defecto, Firebase. Con VITE_BACKEND=local, en localStorage,
// que sincroniza las pestañas de un mismo navegador para probar sin conexión.

import { FirebaseBackend } from './firebaseBackend'
import { LocalBackend } from './localBackend'
import type { Game, Player } from './types'

export interface Backend {
  /** Se resuelve cuando ya sabemos quién es este dispositivo. */
  ready(): Promise<void>
  /** Escucha la partida; devuelve la función para dejar de escuchar. */
  subscribe(code: string, onChange: (game: Game | null) => void): () => void
  exists(code: string): Promise<boolean>
  create(game: Game): Promise<void>
  join(code: string, player: Player): Promise<void>
  vote(code: string, key: string, voterId: string, targetId: string): Promise<void>
  /** Cambios de fase y demás acciones de la anfitriona. */
  hostUpdate(code: string, change: (game: Game) => Game): Promise<void>
  /**
   * Como hostUpdate, pero antes abre las papeletas de `keys`: hasta ese momento
   * nadie puede leerlas, ni siquiera la anfitriona.
   */
  reveal(code: string, keys: string[], change: (game: Game) => Game): Promise<void>
  /** Id de jugadora de este dispositivo en esta partida (null si aún no ha entrado). */
  myId(code: string): string | null
  /** Id que usará este dispositivo al entrar en una partida. */
  newPlayerId(code: string): string
  /** Recuerda que este dispositivo ha entrado en la partida con ese id. */
  setMyId(code: string, id: string): void
}

export const backend: Backend =
  import.meta.env.VITE_BACKEND === 'local' ? new LocalBackend() : new FirebaseBackend()
