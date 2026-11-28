import QRCode from 'qrcode'
import { useEffect, useState } from 'react'
import { Btn, HostBar, PlayerChip, Screen, TopBar } from '../components/ui'
import { backend } from '../game/backend'
import { MIN_PLAYERS } from '../game/content'
import { activePlayers, startGame } from '../game/logic'
import type { Game } from '../game/types'

export function joinUrl(code: string) {
  return `${location.origin}${import.meta.env.BASE_URL}?p=${code}`
}

/** H2 (anfitriona) y J2 (jugadora): sala de espera. */
export function Lobby({ game, myId, isHost }: { game: Game; myId: string; isHost: boolean }) {
  const players = activePlayers(game)
  const me = game.players?.[myId]
  const [qr, setQr] = useState<string | null>(null)

  useEffect(() => {
    if (!isHost) return
    QRCode.toDataURL(joinUrl(game.code), { margin: 0, width: 480, color: { dark: '#1D1424', light: '#FFFFFF' } }).then(setQr)
  }, [isHost, game.code])

  if (!isHost) {
    return (
      <Screen>
        <TopBar right={<span className="pill">{game.code}</span>} />
        <div className="card card--azulejo center">
          <h1 style={{ fontSize: 32 }}>¡Estás dentro, {me?.name}!</h1>
          <p className="muted">
            Espera a que la anfitriona empiece<span className="dots" />
          </p>
        </div>
        <div className="card">
          <span className="eyebrow">Ya estáis {players.length}</span>
          <div className="chips">
            {players.map((p) => (
              <PlayerChip key={p.id} player={p} me={p.id === myId} />
            ))}
          </div>
        </div>
      </Screen>
    )
  }

  const enough = players.length >= MIN_PLAYERS
  return (
    <Screen>
      <TopBar right={<span className="pill">Sala</span>} />
      <div className="card center">
        <span className="eyebrow">Escanead para entrar</span>
        {qr ? <img className="qr" src={qr} alt={`Código QR para entrar en la partida ${game.code}`} /> : <div className="qr" />}
        <span className="muted">o entrad en la web con el código</span>
        <span className="code">{game.code}</span>
      </div>
      <div className="card">
        <span className="eyebrow">{players.length === 1 ? 'Solo estás tú' : `Ya estáis ${players.length}`}</span>
        <div className="chips">
          {players.map((p) => (
            <PlayerChip key={p.id} player={p} me={p.id === myId} />
          ))}
        </div>
      </div>
      <div className="spacer" />
      <HostBar>
        <Btn disabled={!enough} onClick={() => backend.hostUpdate(game.code, startGame)}>
          {enough ? 'Empezar' : `Faltan ${MIN_PLAYERS - players.length} para empezar`}
        </Btn>
      </HostBar>
    </Screen>
  )
}
