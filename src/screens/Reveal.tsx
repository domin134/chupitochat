import { Avatar, Btn, Gift, HostBar, Screen, TopBar } from '../components/ui'
import { backend } from '../game/backend'
import { CATEGORIES } from '../game/content'
import {
  afterWinner,
  currentCategory,
  finishRoulette,
  isLastRound,
  prizesByPlayer,
  rouletteFrame,
  ROULETTE_MS,
  toPalmares,
} from '../game/logic'
import type { Game } from '../game/types'
import { useNow } from '../game/useGame'

interface Props {
  game: Game
  myId: string
  isHost: boolean
}

/** R1: redoble antes de cada ganadora y antes de la más ganadora. Lo avanza la anfitriona sola. */
export function DrumrollScreen({ game }: Props) {
  const final = game.phase === 'redobleFinal'
  return (
    <Screen tone="azulejo">
      <div className="spacer" />
      <div className="center" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <span className="drum" style={{ fontSize: 0 }}>
          <Drum />
        </span>
        <h1 style={{ fontSize: 38 }}>
          {final ? 'Y ahora… el premio a la más ganadora es' : `Y ${currentCategory(game).title.toLocaleLowerCase('es')} de la noche es`}
          <span className="dots" />
        </h1>
        {!final && <p className="muted">Suma de votos de las 3 preguntas</p>}
      </div>
      <div className="spacer" />
    </Screen>
  )
}

function Drum() {
  return (
    <svg width="140" height="120" viewBox="0 0 140 120" aria-hidden="true">
      <path d="M20 22 L4 6 M120 22 L136 6" stroke="#ECEAF4" strokeWidth="8" strokeLinecap="round" />
      <ellipse cx="70" cy="40" rx="56" ry="18" fill="#F7B52E" stroke="#1D1424" strokeWidth="5" />
      <path d="M14 40 V88 C14 98 39 108 70 108 C101 108 126 98 126 88 V40" fill="#FF5B24" stroke="#1D1424" strokeWidth="5" />
      <path d="M14 46 L42 104 L70 50 L98 104 L126 46" fill="none" stroke="#ECEAF4" strokeWidth="5" strokeLinejoin="round" />
    </svg>
  )
}

/** R3: ruleta de desempate. Todos los móviles ven el mismo giro y la misma ganadora. */
export function RouletteScreen({ game, isHost }: Props) {
  const r = game.roulette!
  const now = useNow(true, 50)
  const { current, done } = rouletteFrame(r.candidates, r.winner, Math.max(0, now - r.startedAt))
  const players = r.candidates.map((id) => game.players?.[id]).filter(Boolean)
  const winner = game.players?.[r.winner]

  return (
    <Screen>
      <TopBar right={<span className="pill">Ruleta</span>} />
      <div className="card card--azulejo center">
        <span className="eyebrow">Seguíais empatadas</span>
        <h1 style={{ fontSize: 34 }}>{done ? '¡La ruleta ha hablado!' : 'Gira la ruleta…'}</h1>
      </div>
      <div className="roulette">
        {players.map((p) => (
          <div key={p!.id} className={`roulette__item ${current === p!.id ? 'roulette__item--on' : ''}`}>
            <Avatar id={p!.avatar} size={44} />
            {p!.name}
          </div>
        ))}
      </div>
      {done && winner && (
        <p className="center pop" style={{ fontWeight: 800, fontSize: 22 }}>
          Gana {winner.name}
        </p>
      )}
      <div className="spacer" />
      {isHost && (
        <HostBar>
          <Btn disabled={now - r.startedAt < ROULETTE_MS} onClick={() => backend.hostUpdate(game.code, finishRoulette)}>
            Ver ganadora
          </Btn>
        </HostBar>
      )}
    </Screen>
  )
}

/** P2: ganadora de la categoría. Ni regalo ni misión: lo descubre al abrir el paquete. */
export function WinnerScreen({ game, myId, isHost }: Props) {
  const result = game.results?.[game.round]
  const winner = result ? game.players?.[result.winner] : undefined
  const cat = currentCategory(game)
  const votes = result?.totals?.[result.winner] ?? 0
  const last = isLastRound(game)
  return (
    <Screen>
      <TopBar
        right={
          <span className="pill">
            Premio {game.round + 1} de {game.categoryOrder.length}
          </span>
        }
      />
      <div className="spacer" />
      <div className="center" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <span className="eyebrow" style={{ fontSize: 18 }}>
          {cat.title} es…
        </span>
        {winner && <Avatar id={winner.avatar} size={150} label={winner.name} />}
        <span className="big-name pop">¡{winner?.name}!</span>
        <span className="pill">
          {result?.roulette
            ? 'Por la ruleta'
            : `${votes} ${votes === 1 ? 'voto' : 'votos'} en 3 preguntas${result?.tiebreak ? ' · tras desempate' : ''}`}
        </span>
      </div>
      <Gift />
      <p className="center" style={{ fontWeight: 800, fontSize: 20 }}>
        {winner?.id === myId ? '¡Abre tu regalo delante de todas!' : `¡${winner?.name}, abre tu regalo!`}
      </p>
      <div className="spacer" />
      {isHost && (
        <HostBar>
          <Btn onClick={() => backend.hostUpdate(game.code, (g) => afterWinner(g, Date.now()))}>
            {last ? 'Premio a la más ganadora' : 'Siguiente premio'}
          </Btn>
        </HostBar>
      )}
    </Screen>
  )
}

function wonCategories(game: Game, playerId: string) {
  return Object.entries(game.results ?? {})
    .filter(([, r]) => r.winner === playerId)
    .map(([round]) => CATEGORIES[game.categoryOrder[Number(round)]].title)
}

/** P3: la más ganadora. */
export function MasGanadoraScreen({ game, myId, isHost }: Props) {
  const final = game.final
  const winner = final ? game.players?.[final.winner] : undefined
  const cats = winner ? wonCategories(game, winner.id) : []
  return (
    <Screen>
      <TopBar right={<span className="pill">Premio final</span>} />
      <div className="spacer" />
      <div className="center" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <span className="eyebrow" style={{ fontSize: 18 }}>
          La más ganadora de la noche es…
        </span>
        {winner && <Avatar id={winner.avatar} size={150} label={winner.name} />}
        <span className="big-name pop">¡{winner?.name}!</span>
        <span className="pill">
          {final?.prizes} {final?.prizes === 1 ? 'premio' : 'premios'} de {game.categoryOrder.length}
        </span>
        <div className="chips" style={{ justifyContent: 'center' }}>
          {cats.map((c) => (
            <span key={c} className="chip" style={{ paddingLeft: 12 }}>
              {c}
            </span>
          ))}
        </div>
      </div>
      <Gift />
      <p className="center" style={{ fontWeight: 800, fontSize: 20 }}>
        {winner?.id === myId ? '¡Abre tu regalo delante de todas!' : `¡${winner?.name}, abre tu regalo!`}
      </p>
      <div className="spacer" />
      {isHost && (
        <HostBar>
          <Btn onClick={() => backend.hostUpdate(game.code, toPalmares)}>Ver palmarés</Btn>
        </HostBar>
      )}
    </Screen>
  )
}

/** F1: palmarés, solo categoría y ganadora. */
export function PalmaresScreen({ game, myId }: Props) {
  const prizes = prizesByPlayer(game)
  const champion = game.final ? game.players?.[game.final.winner] : undefined
  return (
    <Screen>
      <TopBar right={<span className="pill">Palmarés</span>} />
      {champion && (
        <div className="card card--rebujito" style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Avatar id={champion.avatar} size={64} />
          <div>
            <span className="eyebrow">La más ganadora</span>
            <h2 style={{ fontSize: 30 }}>{champion.name}</h2>
            <span className="muted">
              {prizes[champion.id]} {prizes[champion.id] === 1 ? 'premio' : 'premios'}
            </span>
          </div>
        </div>
      )}
      <div className="palmares">
        {game.categoryOrder.map((catIndex, round) => {
          const r = game.results?.[round]
          const p = r ? game.players?.[r.winner] : undefined
          return (
            <div key={round} className="palmares__row">
              {p ? <Avatar id={p.avatar} size={44} /> : <span style={{ width: 44 }} />}
              <div>
                <div className="palmares__cat">{CATEGORIES[catIndex].title}</div>
                <div className="palmares__name">
                  {p?.name ?? '—'}
                  {p?.id === myId && <span className="muted"> (tú)</span>}
                </div>
              </div>
            </div>
          )
        })}
      </div>
      <p className="center muted" style={{ marginTop: 8 }}>
        ¡Gracias por jugar!
      </p>
    </Screen>
  )
}
