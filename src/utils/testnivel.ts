import { niveles } from "../types"

import type{
    Nivel, 
    PreguntaNivel,
    EstadoTest,
    RespuestaNivel,
    Palabra
} from "../types"

import { vocabularioEvaluacion, obtenerPalabraPorId } from "./vocabulario"

const PREGUNTAS_POR_NIVEL = 4
export const MIN_ACIERTOS = 3


export function barajar<T>(elementos: T[]): T[] {
    const copia = [...elementos]

    for (let i = copia.length - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i + 1))

        ;[copia[i], copia[j]] = [copia[j], copia[i]]
    }
    return copia
}

export function generarPreguntas(
    nivel: Nivel
): PreguntaNivel[] {
    const candidatas = vocabularioEvaluacion.filter(
        palabra => palabra.nivel === nivel
    )

    if(candidatas.length < PREGUNTAS_POR_NIVEL){
        throw new Error(
            `Faltan palabras para el nivel ${nivel}`
        )
    }

    return barajar(candidatas)
        .slice(0, PREGUNTAS_POR_NIVEL)
        .map(palabra => {
            const traducciones = vocabularioEvaluacion

                .filter(p =>
                    p.tipo === palabra.tipo &&
                    p.traduccion !== palabra.traduccion
                )
            
                .map(p => p.traduccion)
            
            const incorrectas = barajar(
                [...new Set(traducciones)]
            ).slice(0, 3)

            if(incorrectas.length < 3){
                throw new Error(
                    `Faltan opciones para ${palabra.id}`
                )
            }

            return {
                palabraId: palabra.id,
                palabra: palabra.palabra,
                nivel: palabra.nivel,
                ejemplo: palabra.ejemplo,
                correcta: palabra.traduccion,
                opciones: barajar([
                    palabra.traduccion,
                    ...incorrectas
                ])
            }
        })
}

export function crearTest(): EstadoTest {
    return {
        nivel: "A2",
        preguntas: generarPreguntas("A2"),
        indice: 0,
        respuestas: [],
        resultado: null
    }
}

export function registrarRespuesta(
    estado: EstadoTest,
    respuesta : string
): EstadoTest {
    const pregunta = estado.preguntas[estado.indice]

    if(estado.resultado ||  !pregunta){
        return estado
    }

    const respuestas = [
        ...estado.respuestas,
        {
            palabraId : pregunta.palabraId,
            nivel: pregunta.nivel,
            acierto: respuesta === pregunta.correcta
        }
    ]

    if (estado.indice + 1 < estado.preguntas.length){

        return{
            ...estado,
            respuestas,
            indice: estado.indice + 1
        }
    }

    const aciertosBloque = respuestas.filter(
        r => r.nivel === estado.nivel && r.acierto
    ).length

    const aprobado = aciertosBloque >= MIN_ACIERTOS

    const posicion = niveles.indexOf(estado.nivel)

    const siguiente = niveles[
        posicion + (aprobado ? 1 : -1)
    ]

    const yaEvaluado = respuestas.some(
        r => r.nivel === siguiente
    )

    if(!siguiente || yaEvaluado){
        const aprobados = niveles.filter(nivel =>
            respuestas.filter(
                r => r.nivel === nivel && r.acierto
            ).length >= MIN_ACIERTOS
        )

        return {
            ...estado,
            respuestas,
            resultado: {
                nivelEstimado:
                    aprobados[aprobados.length - 1] ?? null,
                aciertos: respuestas.filter(
                    r => r.acierto
                ).length,

                total: respuestas.length
            }
        }
    }
    return{
        nivel: siguiente,
        preguntas: generarPreguntas(siguiente),
        indice: 0,
        respuestas,
        resultado: null
    }
}

export function calcularPorcentaje(
    aciertos: number,
    total: number
): number {
    if(total === 0){
        throw new Error(
            `El numero de preguntas es ${total}`
        )
    }else{
        return (aciertos/total) *100
    }
}

export function obtenerPalabrasFalladas(
    respuestas: RespuestaNivel[]
): Palabra[]{
    return respuestas
        .filter(r => !r.acierto)
        .map(r => obtenerPalabraPorId(r.palabraId))
        .filter((p): p is Palabra => p !== undefined)
}