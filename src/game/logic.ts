// Reglas del juego A como funciones puras: reciben la partida y devuelven la siguiente.
// Las transiciones solo las ejecuta el móvil de la anfitriona.

import { CATEGORIES, QUESTIONS_PER_CATEGORY } from './content'
import type { Game, Player, RoundResult } from './types'

export const DRUMROLL_MS = 3500
export const HURRY_MS = 10_000

const CODE_LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ' // sin O, I ni L

export function generateCode(): string {
  let code = ''
  for (let i = 0; i < 4; i++) code += CODE_LETTERS[Math.floor(Math.random() * CODE_LETTERS.length)]
  return code
}

export function randomId(): string {
  return Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10)
}

export function pick<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)]
}

export function shuffled<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function normalizeName(name: string): string {
  return name.trim().toLocaleLowerCase('es').normalize('NFD').replace(/[̀-ͯ]/g, '')
}

// ---------- Lectura ----------

export function activePlayers(g: Game): Player[] {
  return Object.values(g.players ?? {})
    .filter((p) => !p.kicked)
    .sort((a, b) => a.joinedAt - b.joinedAt)
}

export function currentCategory(g: Game) {
  return CATEGORIES[g.categoryOrder[g.round]]
}

export function questionKey(round: number, question: number) {
  return `r${round}-q${question}`
}

/** Las 3 votaciones de una categoría. */
export function categoryKeys(round: number): string[] {
  return Array.from({ length: QUESTIONS_PER_CATEGORY }, (_, q) => questionKey(round, q))
}

/** Clave de texto para que Firebase no convierta los resultados en una lista. */
export function resultKey(round: number) {
  return `r${round}`
}

export function resultOf(g: Game, round: number): RoundResult | undefined {
  return g.results?.[resultKey(round)]
}

/** Clave de la votación abierta ahora mismo (pregunta o desempate). */
export function currentVoteKey(g: Game): string {
  if (g.phase === 'desempate') return g.tiebreak?.context === 'final' ? 'final-d' : `r${g.round}-d`
  return questionKey(g.round, g.question)
}

export function hasVoted(g: Game, playerId: string, key = currentVoteKey(g)): boolean {
  return Boolean(g.voted?.[key]?.[playerId])
}

export function votedIds(g: Game, key = currentVoteKey(g)): string[] {
  return Object.keys(g.voted?.[key] ?? {})
}

export function tally(g: Game, keys: string[]): Record<string, number> {
  const totals: Record<string, number> = {}
  for (const key of keys) {
    for (const target of Object.values(g.ballots?.[key] ?? {})) {
      totals[target] = (totals[target] ?? 0) + 1
    }
  }
  return totals
}

/** Las que tienen el máximo de votos entre `among` (con 0 votos cuentan como 0). */
export function topAmong(totals: Record<string, number>, among: string[]): string[] {
  let best = -1
  let top: string[] = []
  for (const id of among) {
    const n = totals[id] ?? 0
    if (n > best) {
      best = n
      top = [id]
    } else if (n === best) {
      top.push(id)
    }
  }
  return top
}

function categoryTotals(g: Game): Record<string, number> {
  return tally(g, categoryKeys(g.round))
}

export function prizesByPlayer(g: Game): Record<string, number> {
  const prizes: Record<string, number> = {}
  for (const r of Object.values(g.results ?? {})) if (r) prizes[r.winner] = (prizes[r.winner] ?? 0) + 1
  return prizes
}

function votesByPlayer(g: Game): Record<string, number> {
  const votes: Record<string, number> = {}
  for (const r of Object.values(g.results ?? {})) {
    for (const [id, n] of Object.entries(r?.totals ?? {})) votes[id] = (votes[id] ?? 0) + n
  }
  return votes
}

export function isLastRound(g: Game) {
  return g.round >= g.categoryOrder.length - 1
}

// ---------- Votos (los aplica el backend) ----------

export function withBallot(g: Game, key: string, voter: string, target: string, ballotId: string): Game {
  if (g.voted?.[key]?.[voter]) return g // un voto por cabeza
  return {
    ...g,
    voted: { ...g.voted, [key]: { ...g.voted?.[key], [voter]: true } },
    ballots: { ...g.ballots, [key]: { ...g.ballots?.[key], [ballotId]: target } },
  }
}

// ---------- Transiciones de la anfitriona ----------

export function startGame(g: Game): Game {
  return { ...g, phase: 'categoria', round: 0, question: 0 }
}

export function startQuestions(g: Game): Game {
  return { ...g, phase: 'pregunta', question: 0, hurryUntil: null }
}

export function nextQuestion(g: Game): Game {
  return { ...g, question: g.question + 1, hurryUntil: null }
}

export function hurry(g: Game, now: number): Game {
  return { ...g, hurryUntil: now + HURRY_MS }
}

/** Tras la 3.ª pregunta: suma, decide ganadora, desempate o ruleta, y lanza el redoble. */
export function revealCategory(g: Game, now: number): Game {
  const totals = categoryTotals(g)
  const ids = activePlayers(g).map((p) => p.id)
  // El recuento se guarda ya: el desempate y la ruleta no vuelven a leer las papeletas.
  const base: Game = {
    ...g,
    phase: 'redoble',
    drumrollAt: now,
    hurryUntil: null,
    tiebreak: null,
    roulette: null,
    roundTotals: totals,
  }
  const anyVote = Object.values(totals).some((n) => n > 0)

  if (!anyVote) {
    // «Nadie se ha mojado»: decide la ruleta entre todas.
    return {
      ...base,
      afterDrumroll: 'ruleta',
      roulette: { context: 'categoria', candidates: ids, winner: pick(ids), startedAt: now + DRUMROLL_MS },
    }
  }
  const top = topAmong(totals, Object.keys(totals))
  if (top.length === 1) {
    const result: RoundResult = { winner: top[0], totals }
    return { ...base, afterDrumroll: 'ganadora', results: { ...g.results, [resultKey(g.round)]: result } }
  }
  return { ...base, afterDrumroll: 'desempate', tiebreak: { context: 'categoria', candidates: top } }
}

export function finishDrumroll(g: Game): Game {
  if (!g.afterDrumroll) return g
  return { ...g, phase: g.afterDrumroll, afterDrumroll: null, drumrollAt: null }
}

/** Cierra el desempate: ganadora única o ruleta entre las que siguen empatadas. */
export function revealTiebreak(g: Game, now: number): Game {
  if (!g.tiebreak) return g
  const { context, candidates } = g.tiebreak
  const top = topAmong(tally(g, [currentVoteKey(g)]), candidates)
  if (top.length > 1) {
    return {
      ...g,
      phase: 'ruleta',
      tiebreak: null,
      hurryUntil: null,
      roulette: { context, candidates: top, winner: pick(top), startedAt: now },
    }
  }
  return declareWinner({ ...g, tiebreak: null, hurryUntil: null }, context, top[0], { tiebreak: true })
}

export function finishRoulette(g: Game): Game {
  if (!g.roulette) return g
  const { context, winner } = g.roulette
  return declareWinner({ ...g, roulette: null }, context, winner, { roulette: true })
}

function declareWinner(
  g: Game,
  context: 'categoria' | 'final',
  winner: string,
  how: { tiebreak?: boolean; roulette?: boolean },
): Game {
  if (context === 'final') {
    return { ...g, phase: 'masGanadora', final: { winner, prizes: prizesByPlayer(g)[winner] ?? 0 } }
  }
  const result: RoundResult = { winner, totals: g.roundTotals ?? categoryTotals(g), ...how }
  return { ...g, phase: 'ganadora', results: { ...g.results, [resultKey(g.round)]: result } }
}

/** Desde la ganadora: siguiente categoría o, tras la última, el premio a la más ganadora. */
export function afterWinner(g: Game, now: number): Game {
  if (!isLastRound(g)) return { ...g, phase: 'categoria', round: g.round + 1, question: 0, roundTotals: null }

  const prizes = prizesByPlayer(g)
  const byPrizes = topAmong(prizes, Object.keys(prizes))
  // Empate en premios: desempata el total de votos de toda la partida.
  const top = byPrizes.length > 1 ? topAmong(votesByPlayer(g), byPrizes) : byPrizes
  const base: Game = { ...g, phase: 'redobleFinal', drumrollAt: now }
  if (top.length === 1) {
    return { ...base, afterDrumroll: 'masGanadora', final: { winner: top[0], prizes: prizes[top[0]] ?? 0 } }
  }
  return { ...base, afterDrumroll: 'desempate', tiebreak: { context: 'final', candidates: top } }
}

export function toPalmares(g: Game): Game {
  return { ...g, phase: 'palmares' }
}

// ---------- Ruleta ----------

const ROULETTE_TICKS = 28
const ROULETTE_DELAYS = Array.from({ length: ROULETTE_TICKS }, (_, i) => 70 + Math.pow(i / ROULETTE_TICKS, 2) * 480)
export const ROULETTE_MS = ROULETTE_DELAYS.reduce((a, b) => a + b, 0)

/** Qué nombre resalta la ruleta en cada instante; todos los móviles calculan lo mismo. */
export function rouletteFrame(candidates: string[], winner: string, elapsed: number) {
  const n = candidates.length
  const end = candidates.indexOf(winner)
  const start = (((end - (ROULETTE_TICKS - 1)) % n) + n) % n
  let t = 0
  let tick = 0
  while (tick < ROULETTE_TICKS - 1 && t + ROULETTE_DELAYS[tick] <= elapsed) {
    t += ROULETTE_DELAYS[tick]
    tick++
  }
  return { current: candidates[(start + tick) % n], done: elapsed >= ROULETTE_MS }
}
