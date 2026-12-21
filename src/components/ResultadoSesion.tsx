import type { ResultadoSesion as DatosResultado } from "../types"

interface ResultadoSesionProps{
    resultado: DatosResultado
    onVolver: () => void
}

function ResultadoSesion({
    resultado,
    onVolver
}: ResultadoSesionProps){
    return (
        <div className="app">
            <h1>Sesión completada</h1>

            <p>Has respondido {resultado.respondidas} ejercicios.</p>

            <p>Aciertos: {resultado.aciertos}</p>

            <p>
                Errores: {resultado.respondidas - resultado.aciertos}
            </p>

            <button onClick={onVolver}>Volver al inicio</button>
        </div>
    )
}

export default ResultadoSesion