import { useEffect, useState } from 'react'
import { backend } from './backend'
import type { Game } from './types'

export function useGame(code: string | null) {
  const [game, setGame] = useState<Game | null | undefined>(undefined) // undefined = cargando
  useEffect(() => {
    if (!code) return
    setGame(undefined)
    return backend.subscribe(code, setGame)
  }, [code])
  return game
}

/** Re-renderiza cada `ms` mientras `active` sea true (cuentas atrás, ruleta). */
export function useNow(active: boolean, ms = 100) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (!active) return
    const id = setInterval(() => setNow(Date.now()), ms)
    return () => clearInterval(id)
  }, [active, ms])
  return now
}
