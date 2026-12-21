import { useState } from "react";
import BarraProgreso from "./BarraProgreso";
import type {
    Ejercicio,
    ResultadoSesion
} from "../types"

import { comprobarRespuesta } from "../utils/sesion";

interface SesionProps {
    ejercicios : Ejercicio[]
    onTerminar : (resultado: ResultadoSesion) => void
    onSalir: () => void
}

function Sesion({
    ejercicios,
    onTerminar,
    onSalir
}: SesionProps) {
    const [indice, setIndice] = useState(0)
    const [aciertos, setAciertos] = useState(0)
    const [texto, setTexto] = useState("")
    const [respuestaCorrecta, setRespuestaCorrecta] = 
        useState<boolean | null>(null)
    const ejercicio = ejercicios[indice]

    if(!ejercicio){
        return (
            <div className="app">
                <h1>No hay ejercicios disponibles</h1>
                <p>Añade vocabulario para comenzar una sesión</p>
                <button onClick={onSalir}>Volver al inicio</button>
            </div>

        )
    }

    function responder(respuesta: string){
        if(respuestaCorrecta !== null) return

        const correcta = comprobarRespuesta(ejercicio, respuesta)
        setRespuestaCorrecta(correcta)

        if(correcta) {
            setAciertos(anterior => anterior + 1)
        }
    }

    function siguiente(){
        if(indice + 1 === ejercicios.length){
            onTerminar({
                respondidas: ejercicios.length,
                aciertos
            })
            return
        }

        setIndice(anterior => anterior + 1)
        setTexto("")
        setRespuestaCorrecta(null)
    }
    return (
        <div className="app">
            <h1>Sesión de vocabulario</h1>

            <BarraProgreso
                actual={indice}
                total={ejercicios.length}
                titulo="Progreso de la sesión"
            />
            <p>
                Pregunta {indice + 1} de {ejercicios.length}
            </p>

            {ejercicio.tipo === 'opcion-multiple' ? (
                <>
                <p>¿Qué significa esta palabra?</p>
                <h2>{ejercicio.palabra}</h2>
                <p>{ejercicio.ejemplo}</p>

                <div className="opciones">
                    {ejercicio.opciones.map(opcion => (
                        <button
                            key={opcion}
                            disabled={respuestaCorrecta !== null}
                            onClick={() => responder(opcion)}
                        >
                            {opcion}
                        </button>
                    ))}
        </div>
        </>
    ) : (
        <>
            <p>Escribe esta palabra o expresión en inglés:</p>
            <h2>{ejercicio.traduccion}</h2>

            <form
                onSubmit={evento => {
                    evento.preventDefault()
                    if(texto.trim()) responder(texto)
                }}
            >
                <label htmlFor="respuesta-escrita">
                    Tu respuesta
                </label>
                
                <input 
                    id = "respuesta-escrita"
                    value = {texto}
                    onChange={evento => setTexto(evento.target.value)}
                    disabled={respuestaCorrecta !== null}
                    autoComplete="off"
                />

                <button
                    type="submit"
                    disabled={!texto.trim() || respuestaCorrecta !== null}
                >
                    Comprobar
                </button>
            </form>
        </>
    )}
    
    {respuestaCorrecta !== null && (
        <div className="sesion-resultado" aria-live="polite">
            <h3>
                {respuestaCorrecta ? "¡Correcto!" : "No es correcto"}
            </h3>

            <p>
                {ejercicio.palabra} significa {ejercicio.traduccion}.
            </p>

            <p>{ejercicio.ejemplo}</p>

            <button onClick={siguiente}>
                {indice + 1 === ejercicios.length
                    ? "Ver resultado"
                    : "Siguiente"
                }
            </button>
        </div>
    )}

    <button className="boton-secundario" onClick={onSalir}>
        Abandonar sesión
    </button>
    </div>
    )
}

export default Sesion

