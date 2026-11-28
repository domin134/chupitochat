import { useEffect, useState } from 'react'
import { Btn, Screen, TopBar } from './components/ui'
import { backend } from './game/backend'
import { DRUMROLL_MS, finishDrumroll, hasVoted } from './game/logic'
import { useGame } from './game/useGame'
import { Home } from './screens/Home'
import { Join } from './screens/Join'
import { Lobby } from './screens/Lobby'
import {
  DrumrollScreen,
  MasGanadoraScreen,
  PalmaresScreen,
  RouletteScreen,
  WinnerScreen,
} from './screens/Reveal'
import { CategoryScreen, ControlScreen, VoteScreen, WaitingScreen } from './screens/Round'

function codeFromUrl(): string | null {
  return new URLSearchParams(location.search).get('p')?.toUpperCase() ?? null
}

export default function App() {
  const [code, setCode] = useState<string | null>(codeFromUrl)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    backend
      .ready()
      .then(() => setReady(true))
      .catch((e: unknown) => setError(e instanceof Error ? e.message : String(e)))
  }, [])

  useEffect(() => {
    const onPop = () => setCode(codeFromUrl())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  if (error) {
    return (
      <Screen>
        <TopBar />
        <div className="card center">
          <h1 style={{ fontSize: 28 }}>No podemos conectar</h1>
          <p className="muted">Revisa tu conexión y vuelve a abrir el enlace.</p>
          <p className="error">{error}</p>
        </div>
      </Screen>
    )
  }
  if (!ready) {
    return (
      <Screen>
        <TopBar />
        <p className="center muted">
          Conectando<span className="dots" />
        </p>
      </Screen>
    )
  }

  function go(next: string | null) {
    const url = next ? `${import.meta.env.BASE_URL}?p=${next}` : import.meta.env.BASE_URL
    history.pushState(null, '', url)
    setCode(next)
  }

  return (
    <>
      <ErrorToast />
      {code ? <GameRoot code={code} onExit={() => go(null)} /> : <Home onGo={go} />}
    </>
  )
}

/** Si una escritura falla (sin conexión, reglas…), que se vea en lugar de quedarse colgado. */
function ErrorToast() {
  const [message, setMessage] = useState<string | null>(null)
  useEffect(() => {
    const onError = (e: PromiseRejectionEvent) => {
      const reason = e.reason instanceof Error ? e.reason.message : String(e.reason)
      setMessage(/permission/i.test(reason) ? 'No se ha podido guardar: permiso denegado.' : `Algo ha fallado: ${reason}`)
    }
    window.addEventListener('unhandledrejection', onError)
    return () => window.removeEventListener('unhandledrejection', onError)
  }, [])
  if (!message) return null
  return (
    <div role="alert" style={{ position: 'fixed', top: 12, left: 12, right: 12, zIndex: 20, display: 'flex', justifyContent: 'center' }}>
      <button type="button" className="error" onClick={() => setMessage(null)} style={{ border: 'var(--borde)', maxWidth: 456, cursor: 'pointer' }}>
        {message} · Cerrar
      </button>
    </div>
  )
}

function GameRoot({ code, onExit }: { code: string; onExit: () => void }) {
  const game = useGame(code)
  const [myId, setMyId] = useState(() => backend.myId(code))
  const isHost = Boolean(game && myId && game.hostId === myId)

  // El redoble dura unos segundos; lo cierra el móvil de la anfitriona.
  useEffect(() => {
    if (!game || !isHost) return
    if (game.phase !== 'redoble' && game.phase !== 'redobleFinal') return
    const wait = Math.max(0, (game.drumrollAt ?? 0) + DRUMROLL_MS - Date.now())
    const t = setTimeout(() => backend.hostUpdate(code, finishDrumroll), wait)
    return () => clearTimeout(t)
  }, [game, isHost, code])

  if (game === undefined) {
    return (
      <Screen>
        <TopBar />
        <p className="center muted">
          Volviendo a la partida<span className="dots" />
        </p>
      </Screen>
    )
  }

  if (game === null) {
    return (
      <Screen>
        <TopBar />
        <div className="card center">
          <h1 style={{ fontSize: 30 }}>Esta partida no existe o ya se cerró</h1>
          <p className="muted">Revisa el código {code}.</p>
        </div>
        <Btn onClick={onExit}>Ir al inicio</Btn>
      </Screen>
    )
  }

  const me = myId ? game.players?.[myId] : undefined
  if (!myId || !me) return <Join game={game} onJoined={() => setMyId(backend.myId(code))} />

  if (me.kicked) {
    return (
      <Screen>
        <TopBar />
        <div className="card center">
          <h1 style={{ fontSize: 30 }}>La anfitriona te ha sacado de esta partida</h1>
        </div>
      </Screen>
    )
  }

  const props = { game, myId, isHost }
  switch (game.phase) {
    case 'lobby':
      return <Lobby {...props} />
    case 'categoria':
      return <CategoryScreen {...props} />
    case 'pregunta':
    case 'desempate': {
      const canVote = game.phase === 'pregunta' || game.tiebreak !== null
      if (canVote && !hasVoted(game, myId)) return <VoteScreen key={`${game.round}-${game.question}-${game.phase}`} {...props} />
      return isHost ? <ControlScreen {...props} /> : <WaitingScreen {...props} />
    }
    case 'redoble':
    case 'redobleFinal':
      return <DrumrollScreen {...props} />
    case 'ruleta':
      return <RouletteScreen {...props} />
    case 'ganadora':
      return <WinnerScreen {...props} />
    case 'masGanadora':
      return <MasGanadoraScreen {...props} />
    case 'palmares':
      return <PalmaresScreen {...props} />
  }
}
