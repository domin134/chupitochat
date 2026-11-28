# Chupito Chat · Edición Comida de Navidad

Juego web para una quedada de amigas: cada una juega desde su móvil, la anfitriona crea la partida y enseña un QR.

- **Juego A, «Premios de la noche»:** 8 categorías de 3 preguntas con voto secreto; la más votada abre su regalo. Premio final a la más ganadora.
- **Juego B, «¿Qué haría…?»:** el de los chupitos, en reserva.

Web: https://domin134.github.io/chupitochat/

## Desarrollo

```bash
npm install
npm run dev
```

Abre la dirección que muestra la terminal. Para probar con varias jugadoras, abre varias pestañas.

## Publicación

Cada subida a `main` publica la web con GitHub Actions (`.github/workflows/deploy.yml`). La primera vez hay que activar Pages en el repositorio: **Settings → Pages → Source: GitHub Actions**.

Para probar sin conexión, con la partida guardada en el navegador:

```bash
VITE_BACKEND=local npm run dev
```

## Técnica

- Vite + React + TypeScript, servido como web estática en GitHub Pages.
- Firebase Realtime Database + identidad anónima para la partida en tiempo real (`src/game/firebaseBackend.ts`). En desarrollo cada pestaña es una jugadora distinta; en el móvil la identidad se recuerda para volver a la partida.
- Votos secretos: cada voto se guarda como «ya he votado» + papeleta sin nombre. Nadie puede leer las papeletas hasta que la anfitriona abre esa votación, y en ningún sitio queda quién votó a quién.

## Reglas de Firebase

Las reglas están en `database.rules.json`. Para publicarlas: consola de Firebase → **Realtime Database → Reglas**, pega el contenido del archivo y pulsa **Publicar**. Hay que repetirlo cada vez que cambie el archivo.
