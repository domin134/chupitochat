export type Phase =
  | 'lobby' // H2 / J2
  | 'categoria' // P1
  | 'pregunta' // J3 / J4 / H3
  | 'redoble' // R1 tras la 3.ª pregunta
  | 'desempate' // R2
  | 'ruleta' // R3
  | 'ganadora' // P2
  | 'redobleFinal' // redoble antes de la más ganadora
  | 'masGanadora' // P3
  | 'palmares' // F1

export interface Player {
  id: string
  name: string
  avatar: string
  joinedAt: number
  kicked?: boolean
}

/** Desempate en curso: de una categoría o del premio final. */
export interface Tiebreak {
  context: 'categoria' | 'final'
  candidates: string[]
}

export interface Roulette {
  context: 'categoria' | 'final'
  candidates: string[]
  winner: string
  startedAt: number
}

export interface RoundResult {
  winner: string
  /** Votos sumados en las 3 preguntas, por jugadora. */
  totals: Record<string, number>
  tiebreak?: boolean
  roulette?: boolean
}

export interface FinalResult {
  winner: string
  prizes: number
}

/**
 * Estado de una partida. Pensado para vivir tal cual en Firebase Realtime Database,
 * que no guarda objetos vacíos: cualquier mapa puede llegar como `undefined`.
 */
export interface Game {
  code: string
  hostId: string
  createdAt: number
  categoryOrder: number[]
  phase: Phase
  /** Índice dentro de `categoryOrder`. */
  round: number
  /** 0, 1 o 2. */
  question: number
  players?: Record<string, Player>
  /** Quién ha votado en cada votación (clave de votación → jugadora → true). */
  voted?: Record<string, Record<string, true>>
  /** Papeletas sin nombre (clave de votación → id aleatorio → jugadora votada). */
  ballots?: Record<string, Record<string, string>>
  /** Clave `r0`…`r7`. */
  results?: Record<string, RoundResult>
  /** Votos sumados de la categoría en curso, guardados al revelar. */
  roundTotals?: Record<string, number> | null
  /** Mientras dura el redoble: a qué fase se pasa después. */
  afterDrumroll?: Phase | null
  drumrollAt?: number | null
  tiebreak?: Tiebreak | null
  roulette?: Roulette | null
  final?: FinalResult | null
  hurryUntil?: number | null
}
