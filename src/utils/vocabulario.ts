import datos from "../data/vocabulario.json"
import datosEvaluacion from "../data/vocabularioEvaluacion.json"

import { niveles, categorias, tipos } from "../types"
import type { Palabra } from "../types"

export const vocabulario: Palabra[] = [...datos, ...datosEvaluacion].map(dato => {
    const nivel = niveles.find(n => n === dato.nivel)

    const categoria = categorias.find(
        c => c === dato.categoria
    )

    const tipo = tipos.find(
        t => t === dato.tipo
    )

    if (!nivel || !categoria || !tipo) {

    console.error('Palabra incorrecta:', dato)
    console.log('Nivel recibido:', dato.nivel)
    console.log('Categoría recibida:', dato.categoria)
    console.log('Tipo recibido:', dato.tipo)
    console.log('Niveles permitidos:', niveles)
    console.log('Categorías permitidas:', categorias)
    console.log('Tipos permitidos:', tipos)

    throw new Error(
        `Nivel, categoría o tipos incorrectos: ${dato.id}`
    )
    }

    return {
        ...dato,
        nivel,
        categoria, 
        tipo
    }
})

export function normalizar(texto:string):string{
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[u0300-\u036f]/g, "")
        .trim()
}

export function buscarPalabras(
    texto:string,
    nivel: string,
    categoria: string,
    tipo : string
): Palabra[] {
    const busqueda = normalizar(texto)
    
    return vocabulario.filter(palabra => {
        const coincideTexto = 
            normalizar(palabra.palabra).includes(busqueda) ||
            normalizar(palabra.traduccion).includes(busqueda)
        
        const coincideNivel = 
            nivel === "todos" || palabra.nivel === nivel

        const coincideCategoria = 
            categoria === "todas" || palabra.categoria === categoria
        
        const coincideTipo = 
            tipo === "todos" || palabra.tipo === tipo

        return coincideTexto && coincideNivel && coincideCategoria && coincideTipo
    })
}

export function obtenerPalabraPorId(
    id:string
): Palabra | undefined {
    return vocabulario.find(p => p.id === id)
}

const idsEvaluacion = new Set(
        datosEvaluacion.map(dato=>dato.id)
    )

export const vocabularioEvaluacion = 
    vocabulario.filter(palabra =>
        idsEvaluacion.has(palabra.id)
    )