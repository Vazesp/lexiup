export interface Pregunta{
    palabra: string
    opciones: string[]
    correcta: string
}

export type Pantalla = | "inicio" | "test" | "resultado" | "diccionario" | 'sesion' | 'resultado-sesion'

export const niveles = ["A1", "A2", "B1", "B2", "C1", "C2"] as const

export type Nivel = typeof niveles[number]

export const categorias = [
  'Inglés cotidiano',
  'Inglés profesional',
  'Ingeniería y robótica',
  'Phrasal verbs',
  'Expresiones idiomáticas',
  'Viajes',
  'Inglés académico',
  'Entrevistas de trabajo',
  'Vocabulario avanzado'
] as const

export type Categoria = typeof categorias[number]

export interface Palabra{
    id: string
    palabra: string
    traduccion: string
    nivel: Nivel
    categoria: Categoria
    tipo: string
    ejemplo: string
    ejemploTraduccion: string
}

export const tipos = [
    "Sustantivo",
    "Verbo",
    "Adjetivo",
    "Adverbio",
    "Phrasal verb",
    "Expresión idiomática",
    "Modismo"
] as const  

export type Tipo = typeof tipos[number]

export interface PreguntaNivel extends Pregunta {
    palabraId: string
    nivel: Nivel
    ejemplo: string
}

export interface RespuestaNivel {
    palabraId: string
    nivel: Nivel
    acierto: boolean
}

export interface ResultadoNivel {
    nivelEstimado : Nivel | null
    aciertos: number,
    total: number
}

export interface EstadoTest {
    nivel: Nivel
    preguntas: PreguntaNivel[]
    indice: number
    respuestas: RespuestaNivel[]
    resultado: ResultadoNivel | null
}

export type TipoEjercicio = "opcion-multiple" | "escritura"

export interface Ejercicio {
    palabraId : string
    tipo: TipoEjercicio
    palabra: string
    traduccion: string
    ejemplo: string
    opciones: string[]
}

export interface ResultadoSesion {
    respondidas: number
    aciertos: number
}