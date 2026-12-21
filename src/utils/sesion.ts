import { niveles, tipos } from "../types";

import type {
    Ejercicio, 
    Nivel,
    Palabra
} from "../types"

import { normalizar, vocabulario } from "./vocabulario";
import { barajar } from "./testnivel";

const EJERCICIOS_POR_SESION = 8

export function crearSesion(
    nivelEstimado: Nivel | null
): Ejercicio[] {
    const nivelInicial = nivelEstimado ?? "A1"
    const posicion = niveles.indexOf(nivelInicial)

    const nivelesSeleccionados = [
        niveles[Math.max(0, posicion - 1)],
        nivelInicial
    ]

    const candidatas = vocabulario.filter(palabra =>
        nivelEstimado?.includes(palabra.nivel)
    )

    const seleccionadas = barajar(candidatas).slice(
        0,
        EJERCICIOS_POR_SESION
    )

    return seleccionadas.map((palabra, indice) =>
        crearEjercicio(
            palabra,
            indice % 2 === 0 ? "opcion-multiple" : "escritura"
        )
    )
}

function crearEjercicio(
    palabra: Palabra,
    tipo: Ejercicio["tipo"]
): Ejercicio {
    const traducciones = vocabulario
        .filter(otra => 
            otra.tipo === palabra.tipo &&
            otra.traduccion !== palabra.traduccion
        )
        .map(otra => otra.traduccion)
    
    const incorrectas = barajar(
        [...new Set(traducciones)]
    ).slice(0, 3)

    const tipoFinal = 
        tipo === "opcion-multiple" && incorrectas.length < 3
            ? "escritura"
            : tipo
        
        return {
            palabraId: palabra.id,
            tipo: tipoFinal,
            palabra: palabra.palabra,
            traduccion: palabra.traduccion,
            ejemplo: palabra.ejemplo,
            opciones:
                tipoFinal === "opcion-multiple"
                    ? barajar([palabra.traduccion, ...incorrectas])
                    : []
    
        }
}

export function comprobarRespuesta(
    ejercicio: Ejercicio,
    respuesta: string
): boolean {
    if(ejercicio.tipo === "opcion-multiple"){
        return respuesta === ejercicio.traduccion
    }

    return normalizarRespuesta(respuesta) ===
        normalizarRespuesta(ejercicio.palabra)
}

function normalizarRespuesta(texto: string): string {
    return texto.trim().toLowerCase().replace(/\s+/g, '')
}