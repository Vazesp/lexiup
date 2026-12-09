export interface Pregunta{
    palabra: string,
    opciones: string[],
    correcta: string
}

export type Pantalla = "inicio" | "test" | "resultado"