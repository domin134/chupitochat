import { useState } from 'react'
import { Avatar, Btn, Gift, HostBar, PlayerChip, Screen, TopBar } from '../components/ui'
import { backend } from '../game/backend'
import { QUESTIONS_PER_CATEGORY } from '../game/content'
import {
  activePlayers,
  categoryKeys,
  currentCategory,
  currentVoteKey,
  hurry,
  nextQuestion,
  revealCategory,
  revealTiebreak,
  startQuestions,
  votedIds,
} from '../game/logic'
import type { Game, Player } from '../game/types'
import { useNow } from '../game/useGame'

interface Props {
  game: Game
  myId: string
  isHost: boolean
}

function PrizePill({ game }: { game: Game }) {
  return (
    <span className="pill">
      Premio {game.round + 1} de {game.categoryOrder.length}
    </span>
  )
}

/** P1: presentación de la categoría, con el regalo tapado. */
export function CategoryScreen({ game, isHost }: Props) {
  const cat = currentCategory(game)
  return (
    <Screen>
      <TopBar right={<PrizePill game={game} />} />
      <div className="spacer" />
      <div className="card card--azulejo center pop">
        <span className="eyebrow">Siguiente premio</span>
        <h1 style={{ fontSize: 44 }}>{cat.title}</h1>
      </div>
      <Gift />
      <p className="center muted" style={{ fontWeight: 800 }}>
        ¿Qué será?
      </p>
      <div className="spacer" />
      {isHost && (
        <HostBar>
          <Btn onClick={() => backend.hostUpdate(game.code, startQuestions)}>Empezar preguntas</Btn>
        </HostBar>
      )}
    </Screen>
  )
}

function HurryBanner({ game }: { game: Game }) {
  const active = Boolean(game.hurryUntil && game.hurryUntil > Date.now())
  const now = useNow(active, 250)
  if (!game.hurryUntil || game.hurryUntil <= now) return null
  const s = Math.ceil((game.hurryUntil - now) / 1000)
  return (
    <div className="card card--tinta center" role="status">
      <strong style={{ fontSize: 20 }}>¡Date prisa! {s} s</strong>
    </div>
  )
}

function QuestionCard({ game }: { game: Game }) {
  const cat = currentCategory(game)
  if (game.phase === 'desempate') {
    return (
      <div className="card card--azulejo">
        <span className="eyebrow">{game.tiebreak?.context === 'final' ? 'Desempate final' : 'Ronda de desempate · votáis todas'}</span>
        <h1 style={{ fontSize: 30 }}>
          {game.tiebreak?.context === 'final' ? '¿Quién es la más ganadora?' : `¿Quién es ${cat.title.toLocaleLowerCase('es')}?`}
        </h1>
      </div>
    )
  }
  return (
    <div className="card card--azulejo">
      <span className="eyebrow">
        {cat.title} · Pregunta {game.question + 1} de {QUESTIONS_PER_CATEGORY}
      </span>
      <h1 style={{ fontSize: 27 }}>{cat.questions[game.question]}</h1>
    </div>
  )
}

/** J3 / R2: votar a una jugadora (en desempate, solo entre las empatadas). */
export function VoteScreen({ game, myId, isHost }: Props) {
  const [choice, setChoice] = useState<string | null>(null)
  const [confirming, setConfirming] = useState(false)
  const all = activePlayers(game)
  const options =
    game.phase === 'desempate' ? all.filter((p) => game.tiebreak?.candidates.includes(p.id)) : all
  const chosen = all.find((p) => p.id === choice)
  const key = currentVoteKey(game)

  return (
    <Screen>
      <TopBar right={<PrizePill game={game} />} />
      {game.phase === 'desempate' && (
        <div className="card center">
          <span className="eyebrow">¡Empate!</span>
          <div className="chips" style={{ justifyContent: 'center' }}>
            {options.map((p) => (
              <PlayerChip key={p.id} player={p} />
            ))}
          </div>
          <span className="muted">Si seguís empatadas, decide la ruleta.</span>
        </div>
      )}
      <QuestionCard game={game} />
      <HurryBanner game={game} />
      <span className="eyebrow">Elige a una. Tu voto es secreto.</span>
      <div className="players">
        {options.map((p) => (
          <button
            key={p.id}
            type="button"
            className="player-btn"
            aria-pressed={choice === p.id}
            onClick={() => setChoice(p.id)}
          >
            <Avatar id={p.avatar} size={36} />
            <span>
              {p.name}
              {p.id === myId && <span className="you"> (tú)</span>}
            </span>
          </button>
        ))}
      </div>
      <div className="spacer" />
      <p className="center muted">Puedes votarte a ti misma. Una vez votado, no hay vuelta atrás.</p>
      <Btn disabled={!chosen} onClick={() => setConfirming(true)}>
        {chosen ? `Votar a ${chosen.name}` : 'Elige a una'}
      </Btn>
      {isHost && <p className="center muted">Cuando votes verás el panel de la anfitriona.</p>}

      {confirming && chosen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(29,20,36,0.6)',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            zIndex: 10,
          }}
        >
          <div
            role="dialog"
            aria-label="Confirmar voto"
            className="center"
            style={{
              width: '100%',
              maxWidth: 480,
              padding: '26px 22px 30px',
              borderRadius: '28px 28px 0 0',
              background: 'var(--papel)',
              borderTop: 'var(--borde)',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            <Avatar id={chosen.avatar} size={76} />
            <h2 style={{ fontSize: 30 }}>¿Votas a {chosen.name}?</h2>
            <Btn
              style={{ width: '100%' }}
              onClick={() => backend.vote(game.code, key, myId, chosen.id)}
            >
              Sí, votar
            </Btn>
            <Btn variant="papel" small style={{ width: '100%' }} onClick={() => setConfirming(false)}>
              Cambiar
            </Btn>
          </div>
        </div>
      )}
    </Screen>
  )
}

function VotedCount({ game }: { game: Game }) {
  const total = activePlayers(game).length
  const voted = votedIds(game).length
  return (
    <span className="eyebrow">
      Han votado {voted}/{total}
    </span>
  )
}

/** J4: voto enviado. */
export function WaitingScreen({ game }: Props) {
  const isTiebreak = game.phase === 'desempate'
  const last = isTiebreak || game.question === QUESTIONS_PER_CATEGORY - 1
  return (
    <Screen>
      <TopBar right={<PrizePill game={game} />} />
      <div className="spacer" />
      <div className="card card--rebujito center pop">
        <h1 style={{ fontSize: 36 }}>Voto guardado</h1>
        {!isTiebreak && (
          <span className="eyebrow">
            {game.question + 1} de {QUESTIONS_PER_CATEGORY}
          </span>
        )}
        <p>Ahora a disimular.</p>
      </div>
      <HurryBanner game={game} />
      <div className="card center">
        <VotedCount game={game} />
        <p className="muted">
          {last ? 'Luego llega el redoble' : 'Esperando a la siguiente pregunta'}
          <span className="dots" />
        </p>
        {!isTiebreak && <p className="muted">Hasta la 3.ª pregunta no se ve nada.</p>}
      </div>
      <div className="spacer" />
    </Screen>
  )
}

/** H3: panel de la anfitriona mientras votan las demás. */
export function ControlScreen({ game }: Props) {
  const players = activePlayers(game)
  const voted = new Set(votedIds(game))
  const missing: Player[] = players.filter((p) => !voted.has(p.id))
  const isTiebreak = game.phase === 'desempate'
  const isLast = game.question === QUESTIONS_PER_CATEGORY - 1

  function confirmMissing() {
    if (missing.length === 0) return true
    const names = missing.map((p) => p.name).join(', ')
    return window.confirm(`Faltan por votar: ${names}. ¿Seguir igual?`)
  }

  function advance() {
    if (!confirmMissing()) return
    const now = Date.now()
    if (isTiebreak) backend.reveal(game.code, [currentVoteKey(game)], (g) => revealTiebreak(g, now))
    else if (isLast) backend.reveal(game.code, categoryKeys(game.round), (g) => revealCategory(g, now))
    else backend.hostUpdate(game.code, nextQuestion)
  }

  return (
    <Screen>
      <TopBar right={<PrizePill game={game} />} />
      <QuestionCard game={game} />
      <div className="card">
        <VotedCount game={game} />
        {missing.length === 0 ? (
          <strong style={{ fontSize: 20 }}>¡Ya están todas!</strong>
        ) : (
          <>
            <span className="muted">Faltan:</span>
            <div className="chips">
              {missing.map((p) => (
                <PlayerChip key={p.id} player={p} />
              ))}
            </div>
          </>
        )}
      </div>
      <HurryBanner game={game} />
      <div className="spacer" />
      <HostBar>
        <Btn onClick={advance}>{isTiebreak ? 'Revelar' : isLast ? 'Revelar ganadora' : 'Siguiente pregunta'}</Btn>
        {missing.length > 0 && (
          <Btn variant="papel" small onClick={() => backend.hostUpdate(game.code, (g) => hurry(g, Date.now()))}>
            Meter prisa (10 s)
          </Btn>
        )}
      </HostBar>
    </Screen>
  )
}
