// Partida en Firebase Realtime Database, con identidad anónima por dispositivo.
//
// Estructura en /games/{CODE}:
//   meta      estado de la partida (lo escribe solo la anfitriona)
//   players   jugadoras (cada una escribe la suya)
//   voted     quién ha votado en cada votación (para el «han votado 5/7»)
//   ballots   papeletas sin nombre; nadie las puede leer hasta que se abren
//   revealed  votaciones abiertas (lo escribe solo la anfitriona)
//   results   ganadoras de cada categoría (lo escribe solo la anfitriona)
// Las reglas que lo hacen cumplir están en database.rules.json.

import { initializeApp } from 'firebase/app'
import {
  browserLocalPersistence,
  browserSessionPersistence,
  getAuth,
  setPersistence,
  signInAnonymously,
  type Auth,
} from 'firebase/auth'
import { get, getDatabase, onValue, ref, set, update, type Database } from 'firebase/database'
import { firebaseConfig } from '../firebaseConfig'
import type { Backend } from './backend'
import { randomId } from './logic'
import type { Game, Player } from './types'

type Meta = Omit<Game, 'players' | 'voted' | 'ballots' | 'results'>

/** Firebase no acepta `undefined`: el viaje por JSON lo quita. */
function clean<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

function metaOf(game: Game): Meta {
  const { players: _p, voted: _v, ballots: _b, results: _r, ...meta } = game
  return clean(meta)
}

export class FirebaseBackend implements Backend {
  private db: Database
  private auth: Auth
  private uid: string | null = null
  private readyPromise: Promise<void>
  /** Última versión de cada partida escuchada, para que la anfitriona calcule el siguiente paso. */
  private cache = new Map<string, Game>()

  constructor() {
    const app = initializeApp(firebaseConfig)
    this.db = getDatabase(app)
    this.auth = getAuth(app)
    // En desarrollo cada pestaña es una jugadora distinta; en el móvil, la identidad
    // se recuerda aunque se cierre el navegador, para volver a la partida.
    const persistence = import.meta.env.DEV ? browserSessionPersistence : browserLocalPersistence
    this.readyPromise = setPersistence(this.auth, persistence)
      .then(() => this.auth.authStateReady())
      .then(async () => {
        const user = this.auth.currentUser ?? (await signInAnonymously(this.auth)).user
        this.uid = user.uid
      })
  }

  ready() {
    return this.readyPromise
  }

  private gameRef(code: string, path = '') {
    return ref(this.db, `games/${code}${path ? `/${path}` : ''}`)
  }

  subscribe(code: string, onChange: (g: Game | null) => void) {
    const parts: Partial<Record<'meta' | 'players' | 'voted' | 'results', unknown>> = {}
    const loaded = new Set<string>()
    const names = ['meta', 'players', 'voted', 'results'] as const

    const emit = () => {
      if (loaded.size < names.length) return
      if (!parts.meta) {
        this.cache.delete(code)
        return onChange(null)
      }
      const game = {
        ...(parts.meta as Meta),
        players: (parts.players ?? undefined) as Game['players'],
        voted: (parts.voted ?? undefined) as Game['voted'],
        results: (parts.results ?? undefined) as Game['results'],
      } as Game
      this.cache.set(code, game)
      onChange(game)
    }

    const unsubs = names.map((name) =>
      onValue(this.gameRef(code, name), (snap) => {
        parts[name] = snap.val()
        loaded.add(name)
        emit()
      }),
    )
    return () => unsubs.forEach((u) => u())
  }

  async exists(code: string) {
    return (await get(this.gameRef(code, 'meta'))).exists()
  }

  async create(game: Game) {
    await update(this.gameRef(game.code), {
      meta: metaOf(game),
      ...Object.fromEntries(Object.entries(game.players ?? {}).map(([id, p]) => [`players/${id}`, clean(p)])),
    })
  }

  async join(code: string, player: Player) {
    await set(this.gameRef(code, `players/${player.id}`), clean(player))
  }

  async vote(code: string, key: string, voterId: string, targetId: string) {
    // Una sola escritura: «ya he votado» + papeleta sin nombre con id aleatorio.
    await update(this.gameRef(code), {
      [`voted/${key}/${voterId}`]: true,
      [`ballots/${key}/${randomId()}`]: targetId,
    })
  }

  private current(code: string): Game {
    const game = this.cache.get(code)
    if (!game) throw new Error('La partida no está cargada')
    return game
  }

  private async write(code: string, next: Game) {
    await update(this.gameRef(code), { meta: metaOf(next), results: clean(next.results ?? null) })
  }

  async hostUpdate(code: string, change: (g: Game) => Game) {
    await this.write(code, change(this.current(code)))
  }

  async reveal(code: string, keys: string[], change: (g: Game) => Game) {
    await update(this.gameRef(code), Object.fromEntries(keys.map((k) => [`revealed/${k}`, true])))
    const ballots: Record<string, Record<string, string>> = {}
    await Promise.all(
      keys.map(async (k) => {
        ballots[k] = (await get(this.gameRef(code, `ballots/${k}`))).val() ?? {}
      }),
    )
    await this.write(code, change({ ...this.current(code), ballots }))
  }

  myId() {
    // La misma identidad en todas las partidas; la app comprueba si ya está en la lista.
    return this.uid
  }

  newPlayerId() {
    if (!this.uid) throw new Error('Todavía no hay identidad')
    return this.uid
  }

  setMyId() {
    // La identidad es la de Firebase: no hay nada que guardar.
  }
}
