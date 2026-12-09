import type { Pregunta } from "../types"
import BarraProgreso from "./BarraProgreso"

interface TestNivelProps {
    preguntas : Pregunta[]
    indice: number
    onResponder: (respuesta: string) => void
    onSalir: () => void
}

function TestNivel({
    preguntas,
    indice,
    onResponder,
    onSalir
}:TestNivelProps){
    const preguntaActual = preguntas[indice]

    return (
        <div className="app">
            <h1>Test de vocabulario</h1>

            <BarraProgreso
                actual={indice}
                total={preguntas.length}
                titulo="Progreso del test"
            />

            <p> Pregunta {indice + 1} de {preguntas.length}</p>

            <h2>{preguntaActual.palabra}</h2>

            <p>Seleccion la traducción correcta:</p>

            <div className="opciones">
                {preguntaActual.opciones.map(opcion => (
                    <button 
                    key={opcion}
                    onClick={() => onResponder(opcion)}
                    >
                        {opcion}
                    </button>
                ))}

                <button
                    className="boton-secundario"
                    onClick={onSalir}
                >
                    Abandonar test
                </button>
            </div>
        </div>
    )
}

export default TestNivel