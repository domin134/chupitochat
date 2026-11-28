# La Quedá (Edición Chupito Chat): reglas y pantallas

## 1. Resumen en 5 líneas

1. La anfitriona crea la partida en su móvil, enseña un QR y las demás entran poniendo su nombre. Ella manda en los pasos y también juega.
2. **Modo A, «¿Quién es más probable que…?»**: votación secreta y se revela la más votada, que **se gana un chupito** (con alcohol, sin alcohol o prenda, lo elige cada una).
3. **Modo B, «Premios de la noche»**: 7 categorías con votación secreta. La ganadora se lleva un regalo físico y una misión para el resto de la noche. Aquí no hay chupitos.
4. Al final sale el **ranking de chupitos**. Si se pactó desde el principio, se puede destapar **quién votó a quién**.
5. Todo funciona desde el navegador, sin instalar nada: GitHub Pages + Firebase Realtime Database. Si se cierra el móvil, se vuelve a la partida solo con abrir el enlace.

---

## 2. Reglas

### 2.1 Preparación
- **Jugadoras:** de 3 a 20. Lo ideal es entre 5 y 15.
- **La anfitriona** abre la web, elige el modo (A, B o ambos) y ajusta tres cosas: número de preguntas (10 / **15** / 20 / 30), «chivato al final» (sí / **no**) y tope de chupitos con alcohol (**5** / sin tope). Le sale un QR, un código de 4 letras y un **PIN de anfitriona** de 4 cifras. Mejor apuntarlo, porque con él recupera el mando desde otro móvil.
- **Las demás** escanean el QR (o escriben el código), ponen su nombre y eligen su chupito: **con alcohol · sin alcohol · prenda**. Pueden cambiarlo cuando quieran.
- **Material:** los 7 regalos en una bolsa, vasos de chupito, la bebida y una alternativa sin alcohol (zumo, refresco o mosto).
- **Orden en «ambos»:** primero el modo A para calentar, después el modo B para el clímax, y al final el ranking.

### 2.2 Modo A: «¿Quién es más probable que…?»
1. Sale la pregunta en todos los móviles.
2. Cada una vota en secreto a una jugadora. **Puede votarse a sí misma.** Toca un nombre, confirma, y el voto ya no se puede cambiar.
3. La anfitriona ve «han votado 5/7» y quién falta. Pulsa **Revelar** cuando quiera, aunque falte alguna, o **Saltar** si la pregunta no convence.
4. Revelación: sale la más votada y el reparto de votos (cuántos tiene cada una, nunca quién los dio). La más votada suma **+1 chupito**.
5. **Empate:** todas las empatadas suman +1 y se lo beben juntas, como brindis de empate.
6. La última pregunta sale siempre de la lista de «preguntas finales».

### 2.3 Modo B: «Premios de la noche»
1. La anfitriona presenta la categoría (pantalla P1) y abre la votación.
2. Votación secreta igual que en el modo A, con autovoto permitido.
3. Revelar: la ganadora se lleva el **regalo físico**, se lo pone o lo enseña, y lee su **misión** en voz alta.
4. **Empate:** votación relámpago solo entre las empatadas. Si vuelven a empatar, decide la **ruleta** de la app.
5. Una misma jugadora **puede ganar más de un premio**. Los votos mandan.
6. El modo B **no suma chupitos al ranking**. La ganadora ya tiene regalo y misión, y si sumara también chupitos estaría pagando por partida doble.

### 2.4 Chupitos y ranking
- **Cada vez que eres la más votada en el modo A, +1.** Es lo único que suma.
- Cada chupito se cumple según lo que haya elegido cada una:
  - **Con alcohol:** chupito de lo que haya.
  - **Sin alcohol:** lo mismo, pero con zumo o refresco. Cuenta igual en el ranking.
  - **Prenda:** la app sortea una de esta lista (también cuenta igual):
    cantar un estribillo a grito pelao · imitar con cariño a alguien del grupo · hacer un brindis en verso · 10 segundos de sevillanas · presentar la siguiente pregunta con voz de Canal Sur · contar una anécdota propia que dé un poquito de vergüenza.
- **Tope:** al llegar al tope (5 por defecto), la app cambia sola los siguientes a «sin alcohol» y lo indica con un icono, sin dar explicaciones. El contador del ranking sigue subiendo.
- **Ranking final (F1):** de más a menos chupitos, con títulos: **«La Reina del Chupito»** para la primera y **«La Santa de la Noche»** para la que menos tenga. Si hay empate, comparten puesto y título.

---

## 3. Decisiones

| Tema | Decisión | Por qué |
|---|---|---|
| Chupito en modo A | +1 a la más votada en cada pregunta | Es la gracia del juego y es fácil de seguir |
| Chupito en modo B | No suma | La ganadora ya tiene regalo y misión; así el ranking mide solo el modo A |
| Alternativa sin alcohol | Cada jugadora elige con / sin alcohol / prenda, se puede cambiar en cualquier momento y cuenta igual | Nadie tiene que dar explicaciones y el ranking es justo |
| Tope de chupitos | Configurable (5 por defecto); a partir del tope pasa solo a «sin alcohol» | Evita que la obvia acabe con 9 sin que nadie tenga que hacer de madre |
| Votarse a una misma | Sí, marcado «(tú)» en la lista | Es gracioso, y en grupos pequeños prohibirlo deforma el resultado |
| Cambiar el voto | No: se confirma una vez y queda fijado | Le da tensión y simplifica mucho el voto secreto |
| Empate en A | Chupito compartido para todas las empatadas | Es rápido, no hace falta otra ronda y además brindan |
| Empate en B | Votación relámpago entre empatadas; si se repite, ruleta | Solo hay un regalo; la anfitriona juega, así que no debe desempatar ella |
| Repetir premio en B | Permitido | Los votos mandan; con 5 jugadoras y 7 premios es inevitable |
| Quién falta por votar | Sin temporizador por defecto; la anfitriona puede «meter prisa» (cuenta atrás de 10 s) o revelar igual | El ritmo lo marca el grupo, no un reloj |
| Revelar | Siempre manual, nunca automático | El momento de la revelación es el espectáculo |
| Quién votó a quién | Solo si «chivato» se activó al crear la partida; se puede desactivar luego, pero nunca activar | Todas saben las reglas antes de votar |
| Llegar tarde | Entra en cualquier momento y juega desde la siguiente pregunta, con 0 chupitos | No cambia el recuento de la ronda en curso |
| Reconexión | Automática con la identidad anónima guardada en el móvil | Basta con volver a abrir el enlace |
| Cambiar de móvil | Pone el mismo nombre y la anfitriona aprueba «Es ella» | Nadie puede colarse con el nombre de otra |
| Anfitriona caída | La partida se queda en pausa; vuelve desde su móvil, o desde otro con su PIN; también puede ceder el mando | Sin servidor propio, el estado vive en la base de datos |
| Orden de preguntas | Aleatorio, sin repetir, y con pregunta final del grupo «final» | Siempre suena distinto y termina en alto |
| Plataforma | Firebase Realtime Database + auth anónima | Trae presencia y reglas de seguridad de serie (ver nota técnica) |

---

## 4. Premios de la noche

| Categoría | Regalo | Misión |
|---|---|---|
| La más cotilla | Cámara espía | **Paparazzi oficial:** consigue una foto «robada» de cada una antes de irse a casa y enseña la mejor en el desayuno. |
| La más fiestera | Vincha disco | **No se puede ir antes que nadie.** |
| La más loca | Gafas setenteras | **Arranca-bailes:** cada vez que suene una canción que se sepa, levanta a alguna a bailar. Las gafas no se las quita en toda la noche. |
| La futura famosa o millonaria | Pin VIP | **Estrella atendiendo a la prensa:** firma un autógrafo (en una servilleta) a quien se lo pida, no puede negarse, y da el último brindis de la noche. |
| La más organizada… u olvidadiza | Libreta con boli | **Secretaria de actas:** apunta en la libreta las frases épicas de la noche y las lee en voz alta al final (o en el grupo de WhatsApp mañana). |
| **La más drama** | **Abanico flamenco** (favorito) | **Narradora de culebrón:** todo lo que pase (alguien llega, va al baño, se derrama algo) lo cuenta con voz de telenovela y un abanicazo. |
| **La más ligona** | **Banda «Rompecorazones»** (favorito) | **Celestina:** antes de irse, consigue que alguien de fuera del grupo se haga una foto con todas. |

**Opciones para la más drama:**
- **Abanico flamenco (favorito):** chino o bazar, 1–3 €. Es muy nuestro, sirve para la misión y además da fresquito. Misión: la de la tabla.
- **Corona de reina de plástico:** chino, 1–2 €. Misión «Reina del drama»: cada vez que se queje de algo, tiene que hacerlo con reverencia y voz de reina. Pega, pero coincide con los complementos de cabeza (vincha disco).
- **Paquete de pañuelos con «Lágrimas de cocodrilo» escrito con rotulador:** casi gratis. Misión: dárselo a cada una que se queje esta noche, con un «ay, mi niña» incluido. Más chiste que regalo.

**Opciones para la más ligona:**
- **Banda «Rompecorazones» (favorito):** Amazon, 5–8 € (las de despedida de soltera), o casera con cinta de raso y rotulador dorado. Se ve desde la otra punta del bar y no choca con ningún otro regalo. Misión: la de la tabla.
- **Diadema de antenas con corazones:** chino, 1–2 €. Misión: inventarse un piropo andaluz para cada amiga antes de medianoche. Muy vistosa, pero sería otra cosa en la cabeza junto a la vincha disco.
- **Pintalabios rojo barato:** chino o bazar, 1–3 €. Misión «Beso de la suerte»: un besito (en la mejilla o en una servilleta) a cada amiga antes de cada ronda. Más íntimo y menos de foto.

---

## 5. Flujo de pantallas

### 5.1 Máquina de estados de la partida (la controla la anfitriona)

```mermaid
stateDiagram-v2
    [*] --> lobby: H1 Crear partida
    lobby --> pregunta: Empezar (modo A o ambos)
    lobby --> categoria: Empezar (solo B)

    state "Modo A" as A {
        pregunta --> pregunta: Saltar
        pregunta --> revelacion: Revelar
        revelacion --> empateA: hay empate
        revelacion --> siguienteA: ganadora única
        empateA --> siguienteA: Siguiente
    }
    siguienteA --> pregunta: quedan preguntas
    siguienteA --> categoria: fin del A (modo ambos)
    siguienteA --> final: fin del A (solo A)

    state "Modo B" as B {
        categoria --> votoPremio: Abrir votación
        votoPremio --> desempate: Revelar con empate
        desempate --> ganadora: Revelar (o ruleta si se repite)
        votoPremio --> ganadora: Revelar
    }
    ganadora --> categoria: quedan categorías
    ganadora --> final: última categoría

    final --> chivato: Destapar votos (solo si chivato está activado)
    final --> [*]: Terminar / Otra partida
    chivato --> [*]
```

| Estado (`phase`) | Anfitriona ve | Jugadoras ven |
|---|---|---|
| lobby | H2 | J1 → J2 |
| pregunta | J3 (su voto) → H3 | J3 → J4 |
| revelacion | R1 + botón Siguiente | R1 |
| empateA | R2 + Siguiente | R2 |
| categoria | P1 + Abrir votación | P1 |
| votoPremio | J3 → H3 | J3 → J4 |
| desempate | R2 (versión B) → J3 restringida → H3 | R2 → J3 restringida → J4 |
| ganadora | P2 + Siguiente | P2 |
| final | F1 + Destapar / Terminar | F1 |
| chivato | F2 | F2 |
| (cualquiera, sin conexión) | E1 | E1 |

### 5.2 Ficha por pantalla

**H1 · Crear partida** (anfitriona)
- Muestra: título, selector de modo **A / B / Ambos**, número de preguntas, «chivato al final» (no por defecto), tope de chupitos y su propio nombre y tipo de chupito, porque ella también juega.
- Acciones: **Crear partida**.
- Siguiente: se crea la partida y pasa a H2. Antes aparece un aviso con el **PIN de anfitriona** («apúntalo»).

**H2 · Sala** (anfitriona)
- Muestra: QR enorme, código de 4 letras, lista de jugadoras en directo (con punto verde o gris de conexión) y contador «7 jugadoras».
- Acciones: **Empezar** (activo con 3 o más), abrir **H4 Gestión de jugadoras**.
- Siguiente: Empezar pasa a `pregunta` (A o ambos) o a `categoria` (solo B).

**H3 · Control en ronda** (anfitriona; sustituye a su J4 después de votar)
- Muestra: la pregunta o categoría, «han votado 5/7», avatares de quién falta y, cuando han votado todas, un aviso «¡Ya están todas!».
- Acciones: **Revelar** (si falta alguna, pide confirmar: «Faltan Ana y Pepa. ¿Revelar igual?»), **Meter prisa** (cuenta atrás de 10 s en los móviles de las que faltan), **Saltar** (solo en el modo A; la pregunta no cuenta), acceso a H4.
- Siguiente: Revelar pasa a `revelacion`/`ganadora` o al empate; Saltar pasa a la siguiente `pregunta`.
- Nota: si la anfitriona aún no ha votado, H3 le muestra arriba «Te falta votar a ti» con acceso a J3.

**H4 · Gestión de jugadoras** (anfitriona) · *nueva* (panel lateral u hoja dentro de H2/H3)
- Muestra: lista con estado (conectada, sin conexión, expulsada) y solicitudes «Lucía quiere recuperar su sitio».
- Acciones: **Expulsar**, **Aprobar recuperación**, **Ceder el mando** a otra jugadora y ver el PIN.
- Siguiente: vuelve a H2 o H3.

**J1 · Entrar** (jugadora)
- Muestra: código ya rellenado si llega por el QR (si no, campo para el código), nombre (máx. 14 caracteres), tipo de chupito y, si está activo, el aviso «En esta partida se destapa al final quién votó a quién».
- Acciones: **Entrar**.
- Siguiente: pasa a J2. Si el nombre ya existe: «Ya hay una Lucía. ¿Eres tú? Pide a la anfitriona que te deje entrar, o ponte otro nombre (“Lucía M.”)».

**J2 · Sala de espera** (jugadora)
- Muestra: «¡Estás dentro, {nombre}!», lista de jugadoras que van entrando y su tipo de chupito (editable). Si ha llegado tarde: «Entras en la siguiente pregunta».
- Acciones: cambiar tipo de chupito, salir.
- Siguiente: la anfitriona pulsa Empezar (o abre la siguiente pregunta) y pasa a J3 o P1.

**J3 · Votar** (todas, anfitriona incluida)
- Muestra: la pregunta o categoría y la lista de jugadoras activas en orden aleatorio, con la propia marcada «(tú)». En desempate solo aparecen las empatadas.
- Acciones: tocar un nombre y confirmar «¿Votas a Lucía?».
- Siguiente: al confirmar pasa a J4 (la anfitriona, a H3). Si se revela sin su voto, pasa directamente a R1/P2.

**J4 · Voto enviado** (jugadora)
- Muestra: «Voto guardado. Ahora a disimular», «han votado 5/7» (sin nombres) y la cuenta atrás si la anfitriona ha metido prisa.
- Acciones: ninguna (cambiar tipo de chupito desde el icono).
- Siguiente: la anfitriona revela y pasa a R1, R2 o P2.

**J5 · Mi chupito** (jugadora) · *nueva* (hoja accesible desde un icono en J2–J4)
- Muestra: con alcohol / sin alcohol / prenda y «llevas 3».
- Acciones: cambiar opción.
- Siguiente: se cierra y vuelve a donde estaba.

**R1 · Revelación** (todas)
- Muestra: «La más probable es… ¡LUCÍA!», **+1 chupito** con su modalidad (chupito, sin alcohol o la prenda sorteada), barras con el reparto de votos (solo las que tienen al menos uno, sin decir quién votó) y su total de chupitos.
- Acciones: la anfitriona pulsa **Siguiente**.
- Siguiente: siguiente `pregunta`, `categoria` (fin del A en «ambos») o `final`.

**R2 · Empate** (todas)
- Modo A: «¡Empate!», las empatadas, **+1 para cada una**, «brindis de empate» y el reparto de votos. La anfitriona pulsa **Siguiente**, como en R1.
- Modo B: «Empate por la banda “Rompecorazones”», las empatadas y el aviso «Votación relámpago». La anfitriona pulsa **Desempatar**: J3 solo con las empatadas y después H3. Si vuelve a haber empate, R2 muestra la **ruleta** animada y luego P2.

**P1 · Presentación de categoría** (todas)
- Muestra: número de premio («Premio 3 de 7»), nombre de la categoría con su ilustración y el regalo tapado («¿Qué será?»).
- Acciones: la anfitriona pulsa **Abrir votación**.
- Siguiente: pasa a J3 (`votoPremio`).

**P2 · Ganadora + regalo + misión** (todas)
- Muestra: «La más drama de la noche es… ¡CARMEN!», el regalo destapado, la **misión** en grande y el reparto de votos.
- Acciones: la anfitriona pulsa **Siguiente premio** o **Ver ranking** si era el último.
- Siguiente: siguiente `categoria` o `final`.

**F1 · Ranking final de chupitos** (todas)
- Muestra: podio con «Reina del Chupito», la lista completa con su número de chupitos, «La Santa de la Noche» y, si hubo modo B, un resumen de premios y misiones activas. Si solo se jugó el B, muestra el resumen de premios.
- Acciones de la anfitriona: **Destapar votos** (solo si el chivato está activado), **Otra partida** (mismas jugadoras, preguntas no usadas) y **Terminar**.
- Siguiente: F2 o fin.

**F2 · ¿Quién votó a quién?** (todas; solo con chivato activado)
- Muestra: pregunta a pregunta, quién votó a quién (navegable con flechas), con un destacado para las que se votaron a sí mismas («se votó a sí misma, sin vergüenza ninguna») y estadísticas graciosas como «la que más votos dio a la misma persona».
- Acciones: pasar preguntas y **Terminar**.
- Siguiente: fin.

**E1 · Reconexión** (cualquiera)
- Muestra: «Volviendo a la Quedá…» mientras reconecta. Si tarda más de 5 s: «Sin conexión, reintentando» con botón **Reintentar**. Variantes:
  - Partida terminada o código inexistente: «Esta Quedá ya cerró» con botón para crear una nueva.
  - Anfitriona sin conexión (lo ven las jugadoras): «La anfitriona se ha desconectado, esperando…».
  - **Soy la anfitriona** (enlace discreto): pide el PIN y recupera el mando.
- Siguiente: la pantalla que corresponda a la fase actual.

**E2 · Expulsada** (jugadora) · *nueva*
- Muestra: «La anfitriona te ha sacado de esta partida».
- Acciones: ninguna.
- Siguiente: fin para ella. No puede volver a entrar en esa partida.

**T1 · Pantalla grande** (opcional) · *nueva*
- Muestra en una tele o un portátil (misma URL con `&tv`) las pantallas compartidas (H2 con QR, R1, R2, P1, P2, F1, F2) para verlas todas juntas. No vota ni controla.

---

## 6. Casos límite

| Caso | Qué pasa |
|---|---|
| Alguna no vota | La anfitriona puede revelar igual (con confirmación) o meter prisa (10 s). Un voto no emitido es una abstención. |
| Se cierra el navegador, se bloquea el móvil o cambia de wifi a datos | Al volver al enlace (o simplemente al desbloquear) reconecta sola a la fase actual. Si ya había votado, ve J4. Mientras está sin conexión no cuenta en «han votado X/Y». |
| Cambia de móvil o borra datos | Pone el mismo nombre, sale «¿Eres tú?» y la anfitriona lo aprueba en H4. Recupera sus chupitos y su historial. |
| Llega tarde | Entra en cualquier fase menos F1 y F2. Juega desde la siguiente pregunta o categoría, con 0 chupitos. Puede ganar premios del modo B que falten. |
| La anfitriona se desconecta | La partida se queda congelada en su fase. Las demás ven «esperando a la anfitriona». Ella vuelve desde su móvil, o desde otro con el PIN. Si se va para siempre, puede ceder el mando antes, o otra entra con el PIN. |
| Nombres repetidos | Se comparan sin mayúsculas ni tildes («lucia» = «Lucía»). Hay que elegir otro o pedir recuperación. |
| Mínimo y máximo | Hacen falta 3 para empezar y caben hasta 20 (más no entran bien en la lista de J3). Si con la partida empezada quedan menos de 3 conectadas, H3 avisa, pero se puede seguir. |
| Expulsar | Desde H4. Desaparece de las listas de voto y del ranking. Sus votos ya emitidos se quedan (no se puede saber cuáles eran). No puede volver a entrar con esa identidad. |
| Una jugadora se va de la quedada | La anfitriona la expulsa desde H4 «con cariño» (mismo efecto) o la deja. Si está sin conexión no bloquea nada. |
| Todas votan a personas distintas | Empate entre todas: en A, chupito para todas las votadas; en B, desempate y, si hace falta, ruleta. |
| Nadie vota y se revela | R1 muestra «Nadie se ha mojado» y no hay chupito. En B, ruleta directa entre todas. |
| Ritmo | Modo A: 15 preguntas por defecto (~45 s cada una, ~12 min). Modo B: 7 premios (~2 min cada uno con la entrega, ~15 min). En «ambos», media hora larga. |
| Orden y repeticiones | Las preguntas se barajan al crear la partida, sin repetir. La final sale del grupo «final». En «Otra partida» se excluyen las ya usadas esa noche (se guardan en el móvil de la anfitriona). Saltar no consume la pregunta final. |
| Votarse a una misma en el desempate | Permitido también, por coherencia. |
| Chivato desactivado | Quién votó a quién **no existe** en la base de datos, así que ni la anfitriona puede verlo (ver nota técnica). |

---

## 7. Lista de preguntas

Todas empiezan por **«¿Quién es más probable que…»**. Las marcadas **[final]** valen para cerrar la partida.

### Suaves / rompehielos
1. …llegue tarde a su propia boda y le eche la culpa al tráfico de la Nacional IV?
2. …mande un audio de WhatsApp de más de cinco minutos (y diga «bueno, te dejo» tres veces)?
3. …conteste «ya voy» cuando todavía está en la ducha?
4. …se pierda yendo a casa de alguna de nosotras… habiendo ido mil veces?
5. …se haga amiga de la señora de delante en la cola del Mercadona en menos de dos minutos?
6. …diga «me voy ya» y se quede dos horas más hablando en la puerta?
7. …deje el grupo en visto todo el día y aparezca a las doce con un «¿qué me he perdido?»?
8. …se sepa el horóscopo de todo el grupo y lo use como argumento?
9. …le haya puesto nombre a las plantas de su casa?
10. …monte un debate de media hora sobre si el salmorejo lleva o no lleva huevo?
11. …llore con un anuncio de la tele de Navidad?
12. …tenga el móvil al 2 % y aun así diga «tranquila, que yo hago las fotos»?

### De fiesta y chupitos
13. …pida «la última» y sean tres más?
14. …acabe la noche descalza con los tacones en la mano?
15. …diga «yo hoy no bebo» y sea la primera en pedir chupitos?
16. …se arranque por sevillanas aunque esté sonando reguetón?
17. …se deje la voz cantando Rocío Jurado en el karaoke?
18. …se haga amiga del DJ y consiga que ponga su canción?
19. …acabe desayunando churros con chocolate sin haber pasado por casa?
20. …entre al baño sola y salga con una mejor amiga nueva?
21. …sea la última en irse de la caseta en la Feria de Consolación?
22. …convenza a todas de cambiar de bar tres veces en una noche?
23. …suba una historia a las cuatro de la mañana que mañana tenga que borrar?
24. …se marque un brindis con discurso que nadie le ha pedido?
25. …pierda el móvil o las llaves antes de las tres? **[final]** *(si la noche va a seguir)*

### Cotilleo y amor
26. …se entere de un cotilleo antes que la propia protagonista?
27. …stalkee a alguien hasta las fotos de 2014 y le dé un like sin querer?
28. …mande el mensaje al grupo equivocado?
29. …guarde un secreto… durante exactamente diez minutos?
30. …ligue en la cola del baño?
31. …escriba un «¿qué tal?» a las tantas y por la mañana diga que fue el móvil?
32. …se enamore de un camarero en cada viaje?
33. …haga de Celestina y empareje a dos sin que se den ni cuenta?
34. …se sepa la vida entera de todo su bloque, portero incluido?
35. …haga captura de una conversación y la mande al grupo en menos de un segundo?
36. …tenga una cita a ciegas con una amiga espiando desde otra mesa?
37. …se pase media hora analizando un «ok» de WhatsApp con nosotras?
38. …adivine quién está liado con quién antes que nadie?
39. …defienda a muerte a su crush famoso aunque haga la peor película del año?

### Futuro y locuras
40. …salga en un programa de la tele y la líe parda?
41. …se haga viral con un vídeo bailando?
42. …monte un negocio de algo rarísimo y le vaya de lujo?
43. …se vaya de vacaciones a una isla y ya no vuelva?
44. …se presente a alcaldesa de Utrera (y gane)?
45. …se tatúe algo en un viaje y se arrepienta en el vuelo de vuelta?
46. …entre en un reality de supervivencia y lo gane por pesada?
47. …escriba un libro contando todos nuestros secretos?
48. …se haga famosa y diga en las entrevistas que no nos conoce?
49. …siga saliendo de fiesta con nosotras a los ochenta? **[final]**
50. …nos llame a todas dentro de veinte años para repetir esta noche? **[final]**
51. …organice la próxima quedada y esta vez salga a la primera? **[final]**
52. …tenga la culpa de que esta noche acabe tardísimo? **[final]**

---

## 8. Nota técnica

**Recomendación: Firebase Realtime Database + Firebase Auth anónima.** Trae de serie lo que este juego necesita: presencia (`onDisconnect` para saber quién está conectada y quién falta), auth anónima en una línea, reglas de seguridad declarativas para el voto secreto sin backend propio y SDK por CDN que funciona en GitHub Pages. El plan gratuito (Spark) sobra para una noche con 15 móviles. Supabase compite (Postgres + RLS es más potente), pero la presencia y el realtime con RLS piden más montaje, y los proyectos gratuitos se pausan tras una semana sin uso, lo que es un riesgo si se monta con antelación.

**Modelo de datos mínimo** (`/games/{CODE}`):
- `meta`: `hostUid`, `mode` (A|B|AB), `chivato` (bool), `phase`, `round` (índice actual), `questionOrder[]`, `settings` (nº de preguntas, tope), `createdAt`.
- `players/{uid}`: `name`, `nameKey` (normalizado, para detectar repetidos), `shotPref`, `shots`, `online`, `kicked`, `joinedAt`.
- `rounds/{n}`: `kind` (A | B | B-desempate), `questionId` o `categoryId`, `candidates[]` (en desempate), `status` (voting | revealed | skipped).
- `voted/{n}/{uid}: true` (el contador «5/7»; legible por todas).
- `ballots/{n}/{idAleatorio}`: `{ target }`, más `voter` **solo si el chivato está activado**.
- `results/{n}`: `winners[]`, `counts{}` (lo escribe la anfitriona al revelar).
- `/secrets/{CODE}/pin`: no lo puede leer nadie.

**Voto secreto (reglas):**
- `ballots/{n}` **no es legible** mientras `rounds/{n}/status == 'voting'`; pasa a ser legible para jugadoras de la partida cuando es `revealed`.
- Se vota con **una sola escritura multi-ruta**: `voted/{n}/{miUid}=true` + `ballots/{n}/{idAleatorio}`. La regla del ballot exige que `voted/{n}/{auth.uid}` no existiera antes y sí exista después (comprobando `data` frente a `newData`). Así hay un voto por cabeza sin enlazar el voto con quien lo dio. Sin chivato, el vínculo voto-votante no existe en ningún sitio, ni para la anfitriona con las herramientas de desarrollador.
- El id del ballot es aleatorio (no un push id, que va ordenado por tiempo) y `voted` no guarda la hora, para que no se pueda cruzar por orden de llegada.
- Solo `hostUid` puede escribir `meta/phase`, `rounds/*/status`, `results` y `players/*/shots`. Cada jugadora solo puede escribir su propio `players/{uid}` (nombre y tipo de chupito), y no puede si `kicked == true`.
- Recuperar el mando: se puede escribir `meta/hostUid` si lo hace la anfitriona actual, o si la escritura incluye un `pinAttempt` igual a `/secrets/{CODE}/pin` (la regla compara el valor sin que nadie pueda leerlo).

**Identidad y reconexión:** al abrir la web, `signInAnonymously()`. Firebase guarda la sesión en el navegador, así que el `uid` es el mismo al volver. En `localStorage` se guarda `{code, uid}` y, al cargar, si existe `players/{uid}` en esa partida, se entra directamente a la fase actual (E1 → pantalla correspondiente). `onDisconnect().set(false)` en `players/{uid}/online` alimenta el «quién falta». Si borra datos o cambia de móvil, se genera un `uid` nuevo: la solicitud de recuperación la aprueba la anfitriona, que copia los datos al nuevo uid. En modo incógnito la sesión se pierde al cerrar, así que conviene avisar en J1.

**QR y código:** el código son 4 letras sin caracteres que se confundan (sin O, I ni L), por ejemplo `QDRZ`. El QR apunta a `https://<usuario>.github.io/la-queda/?p=QDRZ`, que abre J1 con el código relleno. El QR se genera en el cliente con una librería ligera desde CDN. Las partidas se borran o caducan pasadas 24 h (campo `createdAt` + limpieza al crear una nueva).

---

## 9. Pendiente de decidir por la usuaria

1. **Regalo de la más drama:** abanico flamenco (mi favorito), corona o pañuelos de cocodrilo.
2. **Regalo de la más ligona:** banda «Rompecorazones» (mi favorita), antenas de corazón o pintalabios.
3. **Tope de chupitos con alcohol:** 5 por defecto, otro número o sin tope.
4. **Chivato al final:** ¿lo dejamos en «no» por defecto o en «sí»? (Se decide al crear la partida.)
5. **Preguntas por partida:** 15 por defecto; ¿os va más 10 o 20?
6. **Repasar la lista de preguntas y prendas:** quitar o añadir guiños locales (Feria de Consolación, Nacional IV, Rocío Jurado) o bromas internas del grupo.
