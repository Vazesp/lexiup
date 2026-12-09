import TarjetaEstadistica from "./TarjetaEstadistica"

interface ResultadoProps {
    aciertos: number
    total: number
    onRepetir : () => void
    onVolver : () => void
}

function Resultado({
    aciertos,
    total,
    onRepetir,
    onVolver
}: ResultadoProps){
    const incorrectas = total-aciertos
    const porcentaje = Math.round(aciertos/total *100)

    return(
        <div className="app">
            <h1>Test finalizado</h1>

            <div className="tarjeta_resultado">
                <h2>{porcentaje}%</h2>

                <div className="estadisticas">
                    <TarjetaEstadistica
                        titulo="Aciertos"
                        valor={aciertos}
                    />

                    <TarjetaEstadistica
                        titulo="Errores"
                        valor={incorrectas}
                    />
                </div>
                {aciertos == total && (
                    <h3>¡Enhorabuena! Resultado perfecto.</h3>
                )}
            </div>

            <div className="opciones">
                <button onClick={onRepetir}>
                    Repetir test
                </button>

                <button 
                    className="boton-secundatio"
                    onClick={onVolver}
                >
                    Volver inicio
                </button>
            </div>
        </div>
    )
}
export default Resultado