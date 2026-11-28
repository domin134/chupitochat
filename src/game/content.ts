// Contenido del juego A, «Premios de la noche». Fuente: documento de reglas.

export interface Category {
  id: string
  title: string
  questions: [string, string, string]
}

export const CATEGORIES: Category[] = [
  {
    id: 'fiestera',
    title: 'La más fiestera',
    questions: [
      '¿Quién sería la última en irse de la Feria aunque al día siguiente trabaje?',
      '¿Quién ha dicho «solo una copa» y ha vuelto a casa de día?',
      '¿Quién se apuntaría a una fiesta en otra ciudad un martes?',
    ],
  },
  {
    id: 'cotilla',
    title: 'La más cotilla',
    questions: [
      '¿Quién se entera antes que nadie de una ruptura?',
      '¿Quién ha stalkeado a un ex hasta las fotos de 2015?',
      '¿Quién te dice «no se lo cuentes a nadie» y ya se lo ha contado a tres?',
    ],
  },
  {
    id: 'fashion',
    title: 'La más fashion',
    questions: [
      '¿Quién se quedaría sin dormir para entrar la primera a las rebajas del Zara?',
      '¿Quién tarda más en elegir qué ponerse para ir al Mercadona?',
      '¿Quién tiene ropa con la etiqueta puesta en el armario?',
    ],
  },
  {
    id: 'despistada',
    title: 'La más despistada',
    questions: [
      '¿Quién se ha subido al coche equivocado convencida de que era el suyo?',
      '¿Quién ha saludado efusivamente a una desconocida pensando que la conocía?',
      '¿Quién se ha enterado de una noticia una semana después que el resto del grupo?',
    ],
  },
  {
    id: 'famosa',
    title: 'La futura famosa o millonaria',
    questions: [
      '¿Quién tiene tan poca vergüenza que podría entrar en un reality?',
      '¿Quién se podría hacer viral por algo que no tenía que salir en internet?',
      '¿Quién se casaría con un futbolista o un millonario?',
    ],
  },
  {
    id: 'dramatica',
    title: 'La más dramática',
    questions: [
      '¿Quién llora viendo el anuncio de la lotería de Navidad?',
      '¿Quién manda un audio de diez minutos para contar algo que pasó en dos?',
      '¿Quién ha dicho «me quiero morir» por un corte de pelo?',
    ],
  },
  {
    id: 'ligona',
    title: 'La más ligona',
    questions: [
      '¿Quién consigue que la inviten a una copa sin abrir la boca?',
      '¿Quién tenía más ligues guardados en el móvil con apodos raros?',
      '¿Quién saldría de una boda con el teléfono de un invitado?',
    ],
  },
  {
    id: 'enamoradiza',
    title: 'La más enamoradiza',
    questions: [
      '¿Quién tiene un amor platónico con un actor o un cantante?',
      '¿Quién se enamora de un camarero solo porque le sonrió?',
      '¿Quién sigue mirando a su novio como el primer día?',
    ],
  },
]

export const MIN_PLAYERS = 3
export const MAX_PLAYERS = 20
export const QUESTIONS_PER_CATEGORY = 3
